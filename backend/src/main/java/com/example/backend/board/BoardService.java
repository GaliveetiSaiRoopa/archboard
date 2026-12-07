package com.example.backend.board;


import com.example.backend.board.BoardDtos.*;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class BoardService {
    private final BoardRepository boardRepository;

    BoardService(BoardRepository boardRepository){
        this.boardRepository = boardRepository;
    }


    @Transactional(readOnly = false)
    public BoardResponse create(CreateRequest request){
       Map<String, Object>content = request.content() == null ? Map.of("nodes", List.of(), "edges" , List.of()) : request.content();
       Board board = new Board(request.name(), content);
       Board saved = boardRepository.save(board);
       return BoardResponse.from(saved);
    }

    public BoardResponse getById(UUID id){
        Board board = boardRepository.findById(id).orElseThrow(() -> new BoardNotFoundException(id));
        return BoardResponse.from(board);
    }

    public List<BoardSummary> getAllList(){
         List<Board>boards = boardRepository.findAll(Sort.by(Sort.Direction.DESC, "updatedAt"));
        return boards.stream().map(BoardSummary::from).toList();
    }

    @Transactional
    public void deleteById(UUID id){
        Board board = boardRepository.findById(id).orElseThrow(() -> new BoardNotFoundException(id));
        boardRepository.deleteById(id);
    }

    @Transactional
    public BoardResponse update(UUID id, UpdateRequest request){
        Board board = boardRepository.findById(id).orElseThrow(() -> new BoardNotFoundException(id));
        if(!request.version().equals(board.getVersion())) {
            throw new BoardVersionConflictException(id);
        }
        board.setName(request.name());
        board.setContent(request.content());
        Board saved = boardRepository.saveAndFlush(board);
        return BoardResponse.from(saved);
    }

}
