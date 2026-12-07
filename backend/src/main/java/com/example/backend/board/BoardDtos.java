package com.example.backend.board;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

public class BoardDtos {
    public record CreateRequest(
            @NotBlank(message = "name can't be empty")
            @Size(max = 120, message = "name can't be more than 120 characters") String name,
            Map<String, Object>content){
    }

    public record UpdateRequest(
            @NotBlank(message = "name can't be empty") @Size(max = 120) String name,
            @NotNull(message = "content can't be null") Map<String, Object>content,
            @NotNull(message = "version can't be null") Integer version
    ){}

    public record BoardResponse(
            UUID id,
            String name,
            Map<String, Object>content,
            Integer version,
            Instant createAt,
            Instant updatedAt
    ){
        public static BoardResponse from(Board board){
            return new BoardResponse(board.getId(),board.getName(), board.getContent(), board.getVersion(),board.getCreatedAt(), board.getUpdatedAt());
        }
    }

    public record BoardSummary(
            UUID id,
            String name,
            Instant updatedAt
    ){
        public static BoardSummary from(Board board){
            return new BoardSummary(board.getId(), board.getName(), board.getUpdatedAt());
        }
    }
}
