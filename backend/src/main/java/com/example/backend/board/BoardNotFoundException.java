package com.example.backend.board;

import java.util.UUID;

public class BoardNotFoundException extends RuntimeException {
    public BoardNotFoundException(UUID id){
        super("Board not found with id" + " " + id);
    }
}
