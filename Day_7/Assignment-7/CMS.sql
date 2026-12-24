CREATE DATABASE CMS;
USE CMS;

CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role ENUM('Admin', 'Staff') NOT NULL DEFAULT 'Staff',
    status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Inactive'
);

CREATE TABLE courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    total_planned_hours DECIMAL(8,2),
    status ENUM('Active', 'Completed', 'Inactive') NOT NULL DEFAULT 'Active',
    CONSTRAINT chk_courses_dates CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date),
    CONSTRAINT chk_courses_hours CHECK (total_planned_hours IS NULL OR total_planned_hours >= 0)
);

CREATE TABLE modules (
    module_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours DECIMAL(8,2),
    status ENUM('Active', 'Completed', 'Inactive') NOT NULL DEFAULT 'Active',
    CONSTRAINT fk_modules_course FOREIGN KEY (course_id) REFERENCES courses(course_id),
    CONSTRAINT chk_modules_hours CHECK (planned_hours IS NULL OR planned_hours >= 0)
);

CREATE TABLE schedules (
    schedule_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    module_id INT NOT NULL,
    staff_id INT NOT NULL,
    schedule_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    session_type ENUM('LECTURE', 'LAB', 'WORKSHOP', 'REVIEW') NOT NULL DEFAULT 'LECTURE',
    topic VARCHAR(255),
    status ENUM('SCHEDULED', 'COMPLETED', 'CANCELLED', 'RESCHEDULED') NOT NULL DEFAULT 'SCHEDULED',
    created_by INT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_schedules_course FOREIGN KEY (course_id) REFERENCES courses(course_id),
    CONSTRAINT fk_schedules_module FOREIGN KEY (module_id) REFERENCES modules(module_id),
    CONSTRAINT fk_schedules_staff FOREIGN KEY (staff_id) REFERENCES users(user_id),
    CONSTRAINT fk_schedules_creator FOREIGN KEY (created_by) REFERENCES users(user_id),
    CONSTRAINT chk_schedules_time CHECK (end_time > start_time)
);

CREATE TABLE teaching_logs (
    log_id INT PRIMARY KEY AUTO_INCREMENT,
    schedule_id INT NOT NULL,
    staff_id INT NOT NULL,
    topics_covered TEXT NOT NULL,
    actual_start_time TIME NOT NULL,
    actual_end_time TIME NOT NULL,
    hours_completed DECIMAL(5,2) NOT NULL,
    remark TEXT,
    status ENUM('Pending', 'Approved', 'Rejected') NOT NULL DEFAULT 'Pending',
    reviewed_by INT,
    rejection_reason TEXT,
    reviewed_at TIMESTAMP NULL DEFAULT NULL,
    submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_logs_schedule FOREIGN KEY (schedule_id) REFERENCES schedules(schedule_id),
    CONSTRAINT fk_logs_staff FOREIGN KEY (staff_id) REFERENCES users(user_id),
    CONSTRAINT fk_logs_reviewer FOREIGN KEY (reviewed_by) REFERENCES users(user_id),
    CONSTRAINT chk_logs_time CHECK (actual_end_time > actual_start_time),
    CONSTRAINT chk_logs_hours CHECK (hours_completed >= 0)
);
