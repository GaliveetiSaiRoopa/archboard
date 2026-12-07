
CREATE TABLE board(
    id UUID  primary key default gen_random_uuid(),
    name VARCHAR(120) NOT NULL,
    content JSONB NOT NULL,
    version INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL Default now(),
    updated_at TIMESTAMPTZ NOT NULL Default now()
);


CREATE INDEX idx_board_updated_at ON board (updated_at DESC);

