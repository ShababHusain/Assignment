CREATE DATABASE IF NOT EXISTS school_directory CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE school_directory;

CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact VARCHAR(50) NOT NULL,
  image TEXT NOT NULL,
  email_id TEXT NOT NULL
);
