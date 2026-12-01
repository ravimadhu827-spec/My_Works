package com.codecoach.service;

import com.codecoach.entity.MockInterview;
import com.codecoach.entity.MockInterviewAnswer;
import com.codecoach.entity.User;
import com.codecoach.entity.UserActivity;
import com.codecoach.exception.BadRequestException;
import com.codecoach.exception.ResourceNotFoundException;
import com.codecoach.repository.MockInterviewAnswerRepository;
import com.codecoach.repository.MockInterviewRepository;
import com.codecoach.repository.UserActivityRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class MockInterviewService {

    private static final Logger logger = LoggerFactory.getLogger(MockInterviewService.class);

    private final MockInterviewRepository interviewRepository;
    private final MockInterviewAnswerRepository answerRepository;
    private final UserActivityRepository activityRepository;
    private final AuthService authService;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${app.ai.api-key:}")
    private String aiApiKey;

    @Value("${app.ai.model:gemini-1.5-flash}")
    private String aiModel;

    public MockInterviewService(MockInterviewRepository interviewRepository,
                                MockInterviewAnswerRepository answerRepository,
                                UserActivityRepository activityRepository,
                                AuthService authService) {
        this.interviewRepository = interviewRepository;
        this.answerRepository = answerRepository;
        this.activityRepository = activityRepository;
        this.authService = authService;
    }

    @Transactional
    public Map<String, Object> startInterview(String interviewType, String technology, String difficulty, int totalQuestions) {
        User user = authService.getCurrentAuthenticatedUser();

        MockInterview interview = MockInterview.builder()
                .user(user)
                .interviewType(interviewType != null ? interviewType : "Technical")
                .technology(technology != null ? technology : "Java")
                .difficulty(difficulty != null ? difficulty : "Intermediate")
                .totalQuestions(totalQuestions > 0 ? totalQuestions : 5)
                .completedQuestions(0)
                .overallScore(0)
                .status("IN_PROGRESS")
                .startedAt(LocalDateTime.now())
                .build();

        MockInterview saved = interviewRepository.save(interview);

        activityRepository.save(UserActivity.builder()
                .user(user)
                .activityType("MOCK_INTERVIEW")
                .description("Started " + interview.getInterviewType() + " Mock Interview in " + interview.getTechnology())
                .build());

        String firstQuestion = generateQuestion(saved.getInterviewType(), saved.getTechnology(), saved.getDifficulty(), 1);

        Map<String, Object> response = new HashMap<>();
        response.put("interviewId", saved.getId());
        response.put("questionIndex", 1);
        response.put("totalQuestions", saved.getTotalQuestions());
        response.put("currentQuestion", firstQuestion);
        response.put("interviewType", saved.getInterviewType());
        response.put("technology", saved.getTechnology());
        response.put("difficulty", saved.getDifficulty());

        return response;
    }

    @Transactional
    public Map<String, Object> submitAnswer(Long interviewId, String questionText, String userAnswer, int currentQuestionIndex) {
        User user = authService.getCurrentAuthenticatedUser();
        MockInterview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Mock interview session not found"));

        if (!interview.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Unauthorized access to interview session");
        }

        // Evaluate answer using AI or deterministic fallback
        Map<String, Object> evaluation = evaluateAnswer(interview.getTechnology(), questionText, userAnswer);

        int score = (int) evaluation.getOrDefault("score", 75);
        String feedback = (String) evaluation.getOrDefault("feedback", "Good effort.");
        String missingConcepts = (String) evaluation.getOrDefault("missingConcepts", "None detected.");

        MockInterviewAnswer answer = MockInterviewAnswer.builder()
                .mockInterview(interview)
                .questionText(questionText)
                .userAnswer(userAnswer)
                .score(score)
                .feedback(feedback)
                .missingConcepts(missingConcepts)
                .build();

        answerRepository.save(answer);

        int completed = interview.getCompletedQuestions() + 1;
        interview.setCompletedQuestions(completed);

        boolean isFinished = completed >= interview.getTotalQuestions();

        Map<String, Object> response = new HashMap<>();
        response.put("score", score);
        response.put("feedback", feedback);
        response.put("missingConcepts", missingConcepts);
        response.put("isFinished", isFinished);
        response.put("completedQuestions", completed);
        response.put("totalQuestions", interview.getTotalQuestions());

        if (!isFinished) {
            String nextQuestion = generateQuestion(interview.getInterviewType(), interview.getTechnology(), interview.getDifficulty(), completed + 1);
            response.put("nextQuestion", nextQuestion);
            response.put("nextQuestionIndex", completed + 1);
        } else {
            // Finalize interview
            finalizeInterview(interview);
            response.put("finalReport", getInterviewReport(interview.getId()));
        }

        interviewRepository.save(interview);
        return response;
    }

    private void finalizeInterview(MockInterview interview) {
        List<MockInterviewAnswer> answers = answerRepository.findByMockInterviewIdOrderByCreatedAtAsc(interview.getId());
        int totalScore = 0;
        int count = answers.size();

        for (MockInterviewAnswer a : answers) {
            totalScore += a.getScore();
        }

        int avgScore = count > 0 ? totalScore / count : 0;
        interview.setOverallScore(avgScore);
        interview.setStatus("COMPLETED");
        interview.setCompletedAt(LocalDateTime.now());

        if (avgScore >= 80) {
            interview.setStrengths("Strong core grasp of technical foundations, accurate terminology, clear communication.");
            interview.setWeaknesses("Minor edge cases and deeper architectural nuances could be further elaborated.");
            interview.setSuggestions("Review system design trade-offs and concurrency pitfalls.");
            interview.setTechnicalFeedback("Excellent performance! Ready for top-tier technical interview rounds.");
        } else if (avgScore >= 60) {
            interview.setStrengths("Solid conceptual understanding, practical problem-solving mindset.");
            interview.setWeaknesses("Answers could be more comprehensive with explicit syntax and performance trade-offs.");
            interview.setSuggestions("Practice writing structured answers emphasizing time/space complexity and internal mechanisms.");
            interview.setTechnicalFeedback("Good baseline. Further review of internal mechanics will help score 85+.");
        } else {
            interview.setStrengths("Understands basic terminology and key keywords.");
            interview.setWeaknesses("Answers lack depth and clear mechanical explanations of how frameworks operate.");
            interview.setSuggestions("Spend dedicated time in the Interview Prep module and review question explanations.");
            interview.setTechnicalFeedback("Needs improvement. Focus on Core Java, Spring lifecycle, and SQL indexes.");
        }

        activityRepository.save(UserActivity.builder()
                .user(interview.getUser())
                .activityType("MOCK_INTERVIEW")
                .description("Completed " + interview.getTechnology() + " Mock Interview (Score: " + interview.getOverallScore() + "/100)")
                .build());
    }

    public Map<String, Object> getInterviewReport(Long interviewId) {
        MockInterview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview not found"));

        List<MockInterviewAnswer> answers = answerRepository.findByMockInterviewIdOrderByCreatedAtAsc(interviewId);

        int correctCount = (int) answers.stream().filter(a -> a.getScore() >= 70).count();
        int incompleteCount = answers.size() - correctCount;

        Map<String, Object> report = new HashMap<>();
        report.put("interviewId", interview.getId());
        report.put("interviewType", interview.getInterviewType());
        report.put("technology", interview.getTechnology());
        report.put("difficulty", interview.getDifficulty());
        report.put("overallScore", interview.getOverallScore());
        report.put("totalQuestions", interview.getTotalQuestions());
        report.put("correctAnswers", correctCount);
        report.put("incompleteAnswers", incompleteCount);
        report.put("technicalFeedback", interview.getTechnicalFeedback());
        report.put("strengths", interview.getStrengths());
        report.put("weaknesses", interview.getWeaknesses());
        report.put("suggestions", interview.getSuggestions());
        report.put("status", interview.getStatus());
        report.put("startedAt", interview.getStartedAt());
        report.put("completedAt", interview.getCompletedAt());
        report.put("answers", answers);

        return report;
    }

    private Map<String, Object> evaluateAnswer(String technology, String question, String answer) {
        if (aiApiKey != null && !aiApiKey.isBlank() && !aiApiKey.startsWith("YOUR_")) {
            try {
                return callAiEvaluation(technology, question, answer);
            } catch (Exception ex) {
                logger.warn("AI evaluation failed, falling back to rule-based evaluation: {}", ex.getMessage());
            }
        }

        // Deterministic evaluation fallback
        Map<String, Object> eval = new HashMap<>();
        String trimmed = answer != null ? answer.trim() : "";
        int wordCount = trimmed.isEmpty() ? 0 : trimmed.split("\\s+").length;

        if (wordCount < 5) {
            eval.put("score", 25);
            eval.put("feedback", "Answer is too brief. Provide a thorough explanation with technical rationale.");
            eval.put("missingConcepts", "Definition, purpose, internal mechanics, and real-world example.");
        } else if (wordCount < 20) {
            eval.put("score", 65);
            eval.put("feedback", "Good starting point, but lacks depth and edge cases.");
            eval.put("missingConcepts", "Internal data structures, thread safety considerations, and performance implications.");
        } else {
            eval.put("score", 88);
            eval.put("feedback", "Comprehensive and well-structured technical answer covering key architectural aspects.");
            eval.put("missingConcepts", "None critical. Could optionally mention memory overhead or compiler optimizations.");
        }

        return eval;
    }

    private Map<String, Object> callAiEvaluation(String technology, String question, String answer) throws Exception {
        String url = "https://generativelanguage.googleapis.com/v1beta/models/" + aiModel + ":generateContent?key=" + aiApiKey;

        String prompt = "You are a senior technical interviewer evaluating a candidate for a " + technology + " role.\n" +
                "Question: " + question + "\n" +
                "Candidate's Answer: " + answer + "\n\n" +
                "Evaluate this answer. Note: this is a text-based interview, evaluate only technical content, precision, and clarity. Do NOT comment on voice or audio.\n" +
                "Respond ONLY with a valid JSON object matching:\n" +
                "{\n" +
                "  \"score\": 85, // integer 0 to 100\n" +
                "  \"feedback\": \"Constructive feedback explaining what was good and what could be improved\",\n" +
                "  \"missingConcepts\": \"Key technical terms or concepts the candidate omitted\"\n" +
                "}";

        Map<String, Object> requestBody = Map.of(
                "contents", List.of(Map.of("parts", List.of(Map.of("text", prompt)))),
                "generationConfig", Map.of("responseMimeType", "application/json")
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        ResponseEntity<String> response = restTemplate.postForEntity(url, entity, String.class);
        JsonNode rootNode = objectMapper.readTree(response.getBody());
        String text = rootNode.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText();

        return objectMapper.readValue(text, new TypeReference<Map<String, Object>>() {});
    }

    private String generateQuestion(String type, String tech, String diff, int index) {
        List<String> javaQuestions = List.of(
                "What is the difference between Comparable and Comparator in Java? When would you prefer one over the other?",
                "How does the Garbage Collector determine when an object is eligible for garbage collection? Explain Strong, Soft, Weak, and Phantom references.",
                "Explain the happens-before relationship and volatile keyword in Java multithreading.",
                "How does ConcurrentHashMap achieve thread safety without locking the entire map?",
                "What are Java Records and how do they differ from traditional immutable classes with Lombok?"
        );

        List<String> sqlQuestions = List.of(
                "Explain the ACID properties of a database transaction and what each guarantees.",
                "What is the difference between WHERE and HAVING clauses in SQL? Give an example.",
                "Explain database normalization from 1NF to 3NF and why denormalization is sometimes practiced in production.",
                "How do clustered and non-clustered indexes differ in storage and retrieval performance?",
                "What are database transactions isolation levels and what concurrency anomalies do they prevent?"
        );

        List<String> springQuestions = List.of(
                "What is the difference between @Component, @Service, @Repository, and @Controller annotations?",
                "Explain Spring Bean Scopes: singleton, prototype, request, and session.",
                "How does Spring Security filter chain authenticate requests via JWT tokens?",
                "What is the difference between JPA and Hibernate? How does Spring Data JPA simplify repository creation?",
                "How does Spring's @Transactional annotation work under the hood via AOP proxies?"
        );

        List<String> hrQuestions = List.of(
                "Tell me about a challenging technical bug or outage you resolved under pressure.",
                "How do you handle disagreement with a senior engineer or product manager regarding architecture?",
                "Describe a project you worked on where requirements changed midway. How did you adapt?",
                "Where do you see yourself technically in the next 3 to 5 years?",
                "Why are you interested in this software engineering position and our engineering culture?"
        );

        if ("HR".equalsIgnoreCase(type)) {
            return hrQuestions.get((index - 1) % hrQuestions.size());
        } else if ("SQL".equalsIgnoreCase(tech)) {
            return sqlQuestions.get((index - 1) % sqlQuestions.size());
        } else if ("Spring Boot".equalsIgnoreCase(tech)) {
            return springQuestions.get((index - 1) % springQuestions.size());
        } else {
            return javaQuestions.get((index - 1) % javaQuestions.size());
        }
    }

    public List<MockInterview> getUserInterviews() {
        User user = authService.getCurrentAuthenticatedUser();
        return interviewRepository.findByUserIdOrderByStartedAtDesc(user.getId());
    }
}
