SET NAMES utf8mb4;
SET sql_mode = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

SET FOREIGN_KEY_CHECKS = 0;

-- =============================================================
-- Tables
-- =============================================================
CREATE TABLE IF NOT EXISTS users (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email           VARCHAR(320)  NOT NULL,
  password        VARCHAR(255)  NOT NULL, 
  tel          VARCHAR(50)   NOT NULL,
  name            VARCHAR(255)  NOT NULL,
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS company (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name         VARCHAR(255)  NOT NULL,
  logo         TEXT          NOT NULL,  
  description  TEXT          NOT NULL,
  location     VARCHAR(255),
  email        VARCHAR(320)  NOT NULL,
  tel          VARCHAR(50)   NOT NULL,
  website      VARCHAR(255),
  created_at   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_company_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS advertisement (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title          VARCHAR(255) NOT NULL,
  description    TEXT         NOT NULL,
  full_description TEXT NOT NULL,
  type_contract  ENUM('CDI','CDD','Internship','Apprenticeship','Freelance') NOT NULL,
  location       VARCHAR(255),
  duration       VARCHAR(100),
  experience     INT UNSIGNED,
  salary         DECIMAL(10,2) NOT NULL, 
  type_hybrid    ENUM('remote','hybrid','on_site') NOT NULL,
  languages      VARCHAR(255),
  studies        VARCHAR(255),
  type_work      ENUM('full_time','part_time','contract','temporary') NOT NULL,
  company_id     INT UNSIGNED NOT NULL,
  start_date     DATE         NOT NULL,
  skills         JSON,
  picture    TEXT         NOT NULL,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_ad_company_id (company_id),
  KEY idx_ad_start_date (start_date),
  KEY idx_ad_location (location),
  CONSTRAINT fk_ad_company
    FOREIGN KEY (company_id) REFERENCES company(id)
    ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `application` (
  id               INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id          INT UNSIGNED,
  company_id       INT UNSIGNED NOT NULL,
  advertisement_id INT UNSIGNED NOT NULL,
  cv               MEDIUMBLOB   NOT NULL, 
  name VARCHAR(255) NOT NULL,
  email VARCHAR(320) NOT NULL,
  tel          VARCHAR(50)   NOT NULL,
  cover_letter     MEDIUMBLOB   NOT NULL, 
  state            ENUM('sent','viewed','interview','rejected','accepted') NOT NULL,
  `read`           BOOLEAN      NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_application_user (user_id),
  KEY idx_application_company (company_id),
  KEY idx_application_ad (advertisement_id),
  CONSTRAINT fk_application_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT fk_application_company
    FOREIGN KEY (company_id) REFERENCES company(id)
    ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT fk_application_ad
    FOREIGN KEY (advertisement_id) REFERENCES advertisement(id)
    ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS admin (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email           VARCHAR(320) NOT NULL,
  password        VARCHAR(255) NOT NULL, 
  name            VARCHAR(255) NOT NULL,
  created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_admin_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

SET FOREIGN_KEY_CHECKS = 1;

-- =============================================================
-- Données d’exemple (seed)
-- =============================================================

INSERT INTO admin (email, password, name) VALUES
  ('guillaume.bozec@epitech.digital', '$2b$10$3UFbUUBRs1Yd9YSAeyUqHOIMrG/lPBAt8bfGdXmLEyXr74lbcgtZC', 'Super Admin')
ON DUPLICATE KEY UPDATE email = email;

INSERT INTO users (email, password, name,tel) VALUES
  ('alice@example.com', '$2y$10$alicehashDEMO', 'Alice Martin',"0102030405"),
  ('bob@example.com',   '$2y$10$bobhashDEMO',   'Bob Dupont',"0102030405"),
  ('guillaume.bozec@epitech.eu','$2b$10$14iVJkRdTjBLqViCKe6ege8s8Jh4zD2EpjZZz6EapOI1OUkgogXAG','Guillaume BOZEC',"0102030405")
ON DUPLICATE KEY UPDATE email = email;

INSERT INTO company (name, logo, description, location, email, tel, website) VALUES
  ('TechNova',   'https://cdn.example.com/logos/technova.png',
   'Éditeur SaaS B2B spécialisé data/IA.', 'Paris, FR',
   'hr@technova.com', '+33 1 23 45 67 89', 'https://technova.com'),
  ('GreenPulse', 'https://cdn.example.com/logos/greenpulse.png',
   'Startup climat/énergie renouvelable.', 'Lyon, FR',
   'jobs@greenpulse.io', '+33 4 11 22 33 44', 'https://greenpulse.io')
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO advertisement
(title, description, full_description, type_contract, location, duration, experience, salary,
 type_hybrid, languages, studies, type_work, company_id, start_date, skills, picture)
VALUES
  ('Développeur·se Backend Go',
   'Développement d’APIs haute performance, CI/CD, MySQL.',
   'Nous recherchons un(e) développeur(se) Backend Go passionné(e) pour rejoindre notre équipe technique en pleine croissance. Vous serez responsable du développement et de la maintenance d\'APIs haute performance, tout en participant à l\'amélioration continue de notre infrastructure.

Responsabilités:
- Concevoir, développer et maintenir des APIs RESTful performantes
- Participer à la mise en place et l\'amélioration des pipelines CI/CD
- Optimiser les performances et la scalabilité des applications
- Collaborer avec les équipes produit et frontend
- Participer aux revues de code et au mentorat technique

Compétences techniques requises:
- Maîtrise de Go et de ses best practices
- Expérience avec MySQL et la conception de bases de données
- Connaissance approfondie de Docker et Kubernetes
- Expérience avec les systèmes de CI/CD (GitLab CI, Jenkins)
- Bonnes pratiques de tests et de documentation

Environnement technique:
- Go, MySQL, Redis
- Docker, Kubernetes
- GitLab CI
- AWS
- Monitoring avec Prometheus/Grafana

Avantages:
- Travail hybride (2-3 jours remote/semaine)
- Matériel au choix
- Formation continue
- Mutuelle 100%
- Tickets restaurant
- RTT',
   'CDI', 'Paris, FR', NULL, 2, 55000.00,
   'hybrid', 'FR,EN', 'Bac+5', 'full_time',
   (SELECT id FROM company WHERE name='TechNova'),
   DATE '2025-11-03', JSON_ARRAY('Go', 'MySQL', 'Docker', 'K8s'),"https://d1csarkz8obe9u.cloudfront.net/posterpreviews/corporate-business-banner-template-design-a1bfc99717878c32d065d97fa71faaf3_screen.jpg?ts=1573704599"),

  ('Data Analyst Junior',
   'Analyses, dashboards, support aux équipes produit.',
   'Stage de 6 mois au sein de l’équipe data de GreenPulse. Vous participerez à la conception de tableaux de bord et à l’analyse de données produit.',
   'Internship', 'Lyon, FR', '6 mois', 0, 15000.00,
   'on_site', 'FR,EN', 'Bac+3', 'full_time',
   (SELECT id FROM company WHERE name='GreenPulse'),
   DATE '2025-10-20', JSON_ARRAY('SQL', 'Python', 'PowerBI'),"https://s3.amazonaws.com/thumbnails.venngage.com/template/5cf343a6-35d2-4fdf-ba6c-65b9f0ecaa0a.png");

INSERT INTO `application` (user_id, company_id, advertisement_id, cv, cover_letter, state)
VALUES
  ((SELECT id FROM users WHERE email='alice@example.com'),
   (SELECT id FROM company WHERE name='TechNova'),
   (SELECT id FROM advertisement WHERE title='Développeur·se Backend Go'),
   'https://cdn.example.com/cv/alice.pdf',
   'https://cdn.example.com/letters/alice-cover.pdf',
   'sent'),
  ((SELECT id FROM users WHERE email='bob@example.com'),
   (SELECT id FROM company WHERE name='GreenPulse'),
   (SELECT id FROM advertisement WHERE title='Data Analyst Junior'),
   'https://cdn.example.com/cv/bob.pdf',
   NULL,
   'viewed');