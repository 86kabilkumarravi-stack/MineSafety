CREATE DATABASE IF NOT EXISTS minesafe
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'minesafe_user'@'localhost'
  IDENTIFIED BY 'minesafe_password';

GRANT ALL PRIVILEGES ON minesafe.* TO 'minesafe_user'@'localhost';
FLUSH PRIVILEGES;
