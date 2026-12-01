package com.codecoach.controller;

import com.codecoach.service.BookmarkService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookmarks")
public class BookmarkController {

    private final BookmarkService bookmarkService;

    public BookmarkController(BookmarkService bookmarkService) {
        this.bookmarkService = bookmarkService;
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getBookmarks() {
        return ResponseEntity.ok(bookmarkService.getUserBookmarks());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteBookmark(@PathVariable Long id) {
        bookmarkService.removeBookmark(id);
        return ResponseEntity.ok(Map.of("message", "Bookmark removed", "status", "success"));
    }
}
