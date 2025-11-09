-- AdoptLink Database Schema
-- Run this script to create the database and tables

CREATE DATABASE IF NOT EXISTS adoptlink;
USE adoptlink;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  type ENUM('parent', 'staff', 'admin') NOT NULL,
  caringsId VARCHAR(255),
  isVerified BOOLEAN DEFAULT FALSE,
  status ENUM('active', 'inactive', 'pending') DEFAULT 'pending',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Staff table (created before parents to allow foreign key reference)
CREATE TABLE IF NOT EXISTS staff (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL UNIQUE,
  role ENUM('Case Worker', 'Social Worker', 'Counselor', 'Verification Officer') NOT NULL,
  department VARCHAR(255) NOT NULL,
  activeCases INT DEFAULT 0,
  status ENUM('Active', 'Inactive', 'On Leave') DEFAULT 'Active',
  joinDate DATE DEFAULT (CURRENT_DATE),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Children table (created before parents to avoid circular dependency)
CREATE TABLE IF NOT EXISTS children (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  dateOfBirth DATE NOT NULL,
  gender ENUM('male', 'female') NOT NULL,
  background TEXT,
  specialNeeds JSON,
  status ENUM('available', 'pending', 'adopted') DEFAULT 'available',
  progress VARCHAR(255) DEFAULT 'Not Started',
  joinedDate DATE DEFAULT (CURRENT_DATE),
  adoptedDate DATE,
  adoptedBy INT,
  photo VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Parents table
CREATE TABLE IF NOT EXISTS parents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL UNIQUE,
  address TEXT,
  occupation VARCHAR(255),
  maritalStatus ENUM('single', 'married', 'divorced', 'widowed'),
  spouseName VARCHAR(255),
  numberOfChildren INT DEFAULT 0,
  annualIncome DECIMAL(15, 2),
  homeType ENUM('owned', 'rented', 'other'),
  appliedFor INT,
  applicationDate DATE DEFAULT (CURRENT_DATE),
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  assignedStaff INT,
  familyInfo JSON,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (appliedFor) REFERENCES children(id) ON DELETE SET NULL,
  FOREIGN KEY (assignedStaff) REFERENCES staff(id) ON DELETE SET NULL,
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Documents table
CREATE TABLE IF NOT EXISTS documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  parentId INT NOT NULL,
  documentType ENUM('Identity Proof', 'Address Proof', 'Income Proof', 'Medical Certificate', 'Other') NOT NULL,
  filePath VARCHAR(500) NOT NULL,
  fileName VARCHAR(255) NOT NULL,
  fileType VARCHAR(50),
  fileSize INT,
  submittedDate DATE DEFAULT (CURRENT_DATE),
  status ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
  verifiedBy INT,
  verifiedDate DATE,
  rejectionReason TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (parentId) REFERENCES parents(id) ON DELETE CASCADE,
  FOREIGN KEY (verifiedBy) REFERENCES staff(id) ON DELETE SET NULL,
  INDEX idx_status (status),
  INDEX idx_parent (parentId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Visits table
CREATE TABLE IF NOT EXISTS visits (
  id INT AUTO_INCREMENT PRIMARY KEY,
  parentId INT NOT NULL,
  childId INT,
  assignedStaff INT NOT NULL,
  visitType ENUM('home-visit', 'follow-up', 'assessment') NOT NULL,
  scheduledDate DATETIME NOT NULL,
  purpose TEXT NOT NULL,
  status ENUM('scheduled', 'completed', 'cancelled', 'reschedule-requested') DEFAULT 'scheduled',
  report TEXT,
  reportAvailable BOOLEAN DEFAULT FALSE,
  rescheduleRequest JSON,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (parentId) REFERENCES parents(id) ON DELETE CASCADE,
  FOREIGN KEY (childId) REFERENCES children(id) ON DELETE SET NULL,
  FOREIGN KEY (assignedStaff) REFERENCES staff(id) ON DELETE CASCADE,
  INDEX idx_status (status),
  INDEX idx_scheduled_date (scheduledDate)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('Home Visit', 'Document Verification', 'Case Review', 'Counseling Session', 'Follow-up Visit') NOT NULL,
  description TEXT NOT NULL,
  assignedTo INT NOT NULL,
  assignedBy INT NOT NULL,
  assignedDate DATE DEFAULT (CURRENT_DATE),
  dueDate DATE NOT NULL,
  status ENUM('pending', 'in-progress', 'completed', 'on-hold') DEFAULT 'pending',
  priority ENUM('Low', 'Medium', 'High') DEFAULT 'Medium',
  relatedTo VARCHAR(255),
  notes TEXT,
  progressNotes TEXT,
  completedDate DATE,
  estimatedCompletion DATE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (assignedTo) REFERENCES staff(id) ON DELETE CASCADE,
  FOREIGN KEY (assignedBy) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_status (status),
  INDEX idx_assigned_to (assignedTo),
  INDEX idx_due_date (dueDate)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Health Records table (for parent dashboard)
CREATE TABLE IF NOT EXISTS health_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  childId INT,
  parentId INT,
  recordDate DATE NOT NULL,
  `condition` VARCHAR(255) NOT NULL,
  treatment TEXT,
  doctor VARCHAR(255),
  status ENUM('Scheduled', 'Completed', 'Cancelled') DEFAULT 'Completed',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (childId) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY (parentId) REFERENCES parents(id) ON DELETE CASCADE,
  INDEX idx_record_date (recordDate)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Immunizations table
CREATE TABLE IF NOT EXISTS immunizations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  childId INT,
  parentId INT,
  vaccine VARCHAR(255) NOT NULL,
  administeredDate DATE NOT NULL,
  nextDueDate DATE,
  status ENUM('Scheduled', 'Completed', 'Cancelled') DEFAULT 'Completed',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (childId) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY (parentId) REFERENCES parents(id) ON DELETE CASCADE,
  INDEX idx_next_due (nextDueDate)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Academic Records table
CREATE TABLE IF NOT EXISTS academic_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  childId INT,
  parentId INT,
  subject VARCHAR(255) NOT NULL,
  grade VARCHAR(50),
  comments TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (childId) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY (parentId) REFERENCES parents(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Activities table
CREATE TABLE IF NOT EXISTS activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  childId INT,
  parentId INT,
  name VARCHAR(255) NOT NULL,
  schedule VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (childId) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY (parentId) REFERENCES parents(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Add foreign keys after all tables are created (to handle circular dependencies)
ALTER TABLE children 
  ADD CONSTRAINT fk_children_adoptedBy 
  FOREIGN KEY (adoptedBy) REFERENCES parents(id) ON DELETE SET NULL;

