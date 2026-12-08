package com.example.backend.board;


import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import com.example.backend.board.BoardDtos.*;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class BoardServiceTest {
   @Mock
   BoardRepository boardRepository;

   @InjectMocks
    BoardService  boardService;

   @Test
   void getByID_whenBoardMissing_throwsNotFound() {
       UUID id = UUID.randomUUID();
       when(boardRepository.findById(id)).thenReturn(Optional.empty());
       assertThatThrownBy(() -> boardService.getById(id)).isInstanceOf(BoardNotFoundException.class);
   }

//   @Test
//    void update_whenVersionIsStale_throwsConflict(){
//       UUID id = UUID.randomUUID();
//       Board board = new Board("Test", Map.of());
//       board.setContent(Map.of("nodes", List.of(), "edges", List.of()));
//       when(boardRepository.findById(id)).thenReturn(Optional.of(board));
//
//       assertThatThrownBy(() -> boardService.update(board.getId(), new UpdateRequest(board.getName(), board.getContent(), 5))).isInstanceOf(BoardVersionConflictException.class);
//       verify(boardRepository, never()).saveAndFlush(any());
//   }


    @Test
    void update_whenVersionIsStale_throwsConflict() {
        // Arrange
        UUID id = UUID.randomUUID();
        Board board = new Board("Test", Map.of());                 // version 0
        when(boardRepository.findById(id)).thenReturn(Optional.of(board));
        UpdateRequest request = new UpdateRequest("New name", Map.of(), 5);   // stale

        // Act + Assert
        assertThatThrownBy(() -> boardService.update(id, request))
                .isInstanceOf(BoardVersionConflictException.class);

        verify(boardRepository, never()).saveAndFlush(any());     // nothing was saved
    }
}
