package com.example.backend.board;


import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import com.example.backend.board.BoardDtos.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/boards")
public class BoardController {
    private final BoardService boardService;

    public BoardController(BoardService boardService){
        this.boardService = boardService;
    }

    @GetMapping("/{id}")
    public BoardResponse getById(@PathVariable UUID id){
        return boardService.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BoardResponse create(@Valid @RequestBody CreateRequest request){
        return boardService.create(request);
    }

    @GetMapping
    public List<BoardSummary> getAllList(){
        return boardService.getAllList();
    }

    @PutMapping("/{id}")
    public BoardResponse update(@PathVariable UUID id, @Valid @RequestBody UpdateRequest request){
       return  boardService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteById(@PathVariable UUID id){
        boardService.deleteById(id);
    }
}
