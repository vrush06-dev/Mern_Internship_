create database mern_web_db;

use mern_web_db;

create table departments(
		department_id int primary key auto_increment,
    department_name varchar(50) unique not null,
    location varchar(50) not null
    );
    
create table users(
		id int primary key auto_increment,
    first_name varchar(50) not null,
    last_name varchar(50) not null,
    email varchar(100) unique not null,
    phone varchar(15) unique,
    city varchar(50) not null,
    role enum('admin','staff') default 'staff',
    is_active boolean default true,
    department_id int,
    created_at timestamp default current_timestamp,
    foreign key (department_id) references departments(department_id)
    );
   
Insert into departments(department_name,location) values
('IT', 'Pune'),
('HR', 'Mumbai'),
('Finance', 'Nashik'),
('Marketing', 'Nagpur'),
('Sales', 'Kolhapur');

Insert into users VALUES
(1, 'Rahul', 'Patil', 'rahul@example.com', '9000000001', 'Pune', 'admin', TRUE, 1, CURRENT_TIMESTAMP),
(2, 'Priya', 'Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'staff', TRUE, 2, CURRENT_TIMESTAMP),
(3, 'Amit', 'Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'staff', TRUE, 1, CURRENT_TIMESTAMP),
(4, 'Sneha', 'Joshi', 'sneha@example.com', '9000000004', 'Nashik', 'staff', TRUE, 3, CURRENT_TIMESTAMP),
(5, 'Rohan', 'Shinde', 'rohan@example.com', '9000000005', 'Mumbai', 'admin', TRUE, 2, CURRENT_TIMESTAMP),
(6, 'Neha', 'Pawar', 'neha@example.com', '9000000006', 'Pune', 'staff', TRUE, 1, CURRENT_TIMESTAMP),
(7, 'Akash', 'Kadam', 'akash@example.com', '9000000007', 'Nagpur', 'staff', TRUE, 4, CURRENT_TIMESTAMP),
(8, 'Pooja', 'Jadhav', 'pooja@example.com', '9000000008', 'Kolhapur', 'staff', TRUE, 5, CURRENT_TIMESTAMP),
(9, 'Aditya', 'More', 'aditya@example.com', '9000000009', 'Pune', 'staff', TRUE, 1, CURRENT_TIMESTAMP),
(10, 'Sakshi', 'Kulkarni', 'sakshi@example.com', '9000000010', 'Mumbai', 'admin', TRUE, 2, CURRENT_TIMESTAMP);

-- q3.Display all records from both users and departments tables
select * from users;

select * from departments;

select first_name,last_name,email,phone from users;

select * from users where city = 'Pune';

select * from users where role = 'staff' and city = 'Pune';

select * from users where city in ('Mumbai', 'Pune');

select * from users order by first_name asc;

select * from users order by id desc limit 5;

select u.first_name,u.last_name,d.department_name from departments as d join users as u on d.department_id = u.department_id;

select u.first_name,u.last_name ,u.email from departments as d join users as u where d.department_name = 'IT';

select u.first_name,u.last_name ,d.location from departments as d join users as u where d.location = 'Mumbai';

select u.first_name,u.last_name ,d.department_name from departments as d join users as u where u.role = 'ADMIN' and d.location = 'Mumbai';

select u.first_name,u.last_name ,u.city, d.department_name from departments as d join users as u where u.city = 'Pune';

select u.first_name,u.last_name ,d.department_name from departments as d join users as u order by d.department_name;










