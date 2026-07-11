CREATE DATABASE IF NOT EXISTS projet_amine_db;

CREATE USER IF NOT EXISTS 'projet_amine'@'%' IDENTIFIED BY 'projet_amine_password';
GRANT ALL PRIVILEGES ON projet_amine_db.* TO 'projet_amine'@'%';
FLUSH PRIVILEGES;

USE projet_amine_db;
