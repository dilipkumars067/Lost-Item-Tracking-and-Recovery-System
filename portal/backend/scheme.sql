
-- Create Database
CREATE DATABASE projectDB;

USE projectDB;


-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(150),
    password VARCHAR(255)
);


-- Posts Table
CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    category VARCHAR(100),
    description TEXT,
    image LONGTEXT,
    location VARCHAR(255),
    contact VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Available',
    user_email VARCHAR(150)
);
