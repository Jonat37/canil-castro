CREATE DATABASE IF NOT EXISTS canil_castro
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE canil_castro;

CREATE TABLE IF NOT EXISTS submissions (
  id          VARCHAR(64)  NOT NULL,
  created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  nome_completo VARCHAR(255),
  email         VARCHAR(255),
  telefone      VARCHAR(30),
  nome_cao      VARCHAR(100),
  dados         JSON         NOT NULL,

  PRIMARY KEY (id),
  INDEX idx_nome_completo (nome_completo),
  INDEX idx_email         (email),
  INDEX idx_telefone      (telefone),
  INDEX idx_nome_cao      (nome_cao),
  INDEX idx_created_at    (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
