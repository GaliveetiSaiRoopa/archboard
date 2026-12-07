package com.example.backend.board;

import java.util.UUID;

public class BoardVersionConflictException extends RuntimeException {
    public BoardVersionConflictException(UUID id) {
        super("Board " + id + " was modified by someone else");
    }
}
