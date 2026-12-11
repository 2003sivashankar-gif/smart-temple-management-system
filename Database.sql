CREATE DATABASE temple_management;

USE temple_management;
CREATE TABLE roles (
    role_id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255)
);

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,

    role_id INT NOT NULL,

    full_name VARCHAR(100) NOT NULL,

    email VARCHAR(100) NOT NULL UNIQUE,

    phone VARCHAR(20),

    username VARCHAR(50) NOT NULL UNIQUE,

    password VARCHAR(255) NOT NULL,

    profile_image VARCHAR(255),

    status ENUM('Active','Inactive') DEFAULT 'Active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(role_id)
    REFERENCES roles(role_id)
);

INSERT INTO roles(role_name,description)

VALUES

('Admin','System Administrator'),

('Temple Staff','Temple Staff'),

('Devotee','Temple Devotee');

SELECT * FROM roles;

DESCRIBE users;

CREATE TABLE devotees (

    devotee_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    address VARCHAR(255),

    date_of_birth DATE,

    gender ENUM('Male','Female','Other'),

    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE

);

CREATE TABLE donation_types (

    donation_type_id INT AUTO_INCREMENT PRIMARY KEY,

    type_name VARCHAR(100) NOT NULL UNIQUE,

    description VARCHAR(255)

);

CREATE TABLE donations (

    donation_id INT AUTO_INCREMENT PRIMARY KEY,

    devotee_id INT,

    donation_type_id INT NOT NULL,

    amount DECIMAL(10,2),

    donation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    payment_method ENUM(
        'Cash',
        'Card',
        'Online'
    ),

    receipt_image VARCHAR(255),

    status ENUM(
        'Pending',
        'Approved',
        'Rejected'
    ) DEFAULT 'Pending',


    FOREIGN KEY(devotee_id)
    REFERENCES devotees(devotee_id)
    ON DELETE SET NULL,


    FOREIGN KEY(donation_type_id)
    REFERENCES donation_types(donation_type_id)

);

CREATE TABLE events (

    event_id INT AUTO_INCREMENT PRIMARY KEY,

    event_name VARCHAR(150) NOT NULL,

    description TEXT,

    event_date DATE NOT NULL,

    start_time TIME,

    end_time TIME,

    location VARCHAR(150),

    created_by INT,

    status ENUM(
        'Upcoming',
        'Completed',
        'Cancelled'
    ) DEFAULT 'Upcoming',


    FOREIGN KEY(created_by)
    REFERENCES users(user_id)

); 

CREATE TABLE resources (

    resource_id INT AUTO_INCREMENT PRIMARY KEY,

    resource_name VARCHAR(100) NOT NULL,

    category VARCHAR(100),

    unit VARCHAR(50),

    description VARCHAR(255)

);

CREATE TABLE inventory (

    inventory_id INT AUTO_INCREMENT PRIMARY KEY,

    resource_id INT NOT NULL,

    quantity INT DEFAULT 0,

    minimum_stock INT DEFAULT 10,

    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,


    FOREIGN KEY(resource_id)
    REFERENCES resources(resource_id)

);



CREATE TABLE predictions (

    prediction_id INT AUTO_INCREMENT PRIMARY KEY,

    prediction_type VARCHAR(100),

    predicted_value DECIMAL(10,2),

    prediction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    accuracy DECIMAL(5,2),

    model_name VARCHAR(100),

    remarks VARCHAR(255)

); 

CREATE TABLE notifications (

    notification_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    title VARCHAR(150),

    message TEXT,

    notification_type ENUM(
        'Event',
        'Donation',
        'System',
        'Alert'
    ),

    status ENUM(
        'Read',
        'Unread'
    ) DEFAULT 'Unread',


    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,


    FOREIGN KEY(user_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE

); 

CREATE TABLE feedback (

    feedback_id INT AUTO_INCREMENT PRIMARY KEY,

    devotee_id INT,

    rating INT CHECK(rating BETWEEN 1 AND 5),

    comments TEXT,

    feedback_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,


    FOREIGN KEY(devotee_id)
    REFERENCES devotees(devotee_id)
    ON DELETE SET NULL

);


SHOW TABLES;

INSERT INTO users
(
role_id,
full_name,
email,
phone,
username,
password
)

VALUES

(
1,
'Temple Administrator',
'admin@temple.com',
'0771234567',
'admin',
'admin123'
);


INSERT INTO users
(
role_id,
full_name,
email,
phone,
username,
password
)

VALUES

(
2,
'Temple Manager',
'staff@temple.com',
'0775555555',
'staff',
'staff123'
);


INSERT INTO users
(
role_id,
full_name,
email,
phone,
username,
password
)

VALUES

(
3,
'Kumar Raj',
'kumar@gmail.com',
'0712345678',
'kumar',
'kumar123'
);


SELECT * FROM users;


INSERT INTO devotees
(
user_id,
address,
date_of_birth,
gender
)

VALUES

(
3,
'Jaffna Sri Lanka',
'2000-05-10',
'Male'
);

INSERT INTO donation_types
(type_name,description)

VALUES

('Money','Financial donation'),

('Food','Food donation'),

('Flowers','Flower offering'),

('Materials','Temple equipment');

INSERT INTO resources
(
resource_name,
category,
unit
)

VALUES

('Rice',
'Food',
'Kg'),

('Flowers',
'Pooja Material',
'Bundle'),

('Oil',
'Pooja Material',
'Liters'),

('Cleaning Items',
'Maintenance',
'Pieces');


INSERT INTO inventory
(
resource_id,
quantity,
minimum_stock
)

VALUES

(1,500,100),

(2,200,50),

(3,100,20);

INSERT INTO events
(
event_name,
description,
event_date,
location,
status
)

VALUES

(
'Maha Shivaratri Festival',
'Annual Hindu Festival',
'2026-03-15',
'Main Temple Hall',
'Upcoming'
);


USE temple_management;

SELECT * FROM users;


