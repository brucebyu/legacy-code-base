CREATE DATABASE IF NOT EXISTS yuvegandb;
USE yuvegandb;

CREATE USER 'yuveganuser'@'%' IDENTIFIED BY 'tomcat123';
GRANT ALL PRIVILEGES ON yuvegandb.* TO 'yuveganuser'@'%';

CREATE USER 'yuveganuser'@'localhost' IDENTIFIED BY 'tomcat123';
GRANT ALL PRIVILEGES ON yuvegandb.* TO 'yuveganuser'@'localhost';

FLUSH PRIVILEGES;



