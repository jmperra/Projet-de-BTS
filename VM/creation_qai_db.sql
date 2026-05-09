CREATE DATABASE IF NOT EXISTS qai_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE qai_db;

CREATE TABLE technicien (
    id_technicien INT AUTO_INCREMENT PRIMARY KEY,
    login VARCHAR(100) NOT NULL UNIQUE,
    mot_de_passe_hash VARCHAR(255) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'technicien',
    actif BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE campagne_mesure (
    id_campagne INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(150) NOT NULL,
    adresse VARCHAR(255),
    code_postal VARCHAR(10),
    ville VARCHAR(100),
    date_debut DATETIME,
    date_fin DATETIME,
    frequence_echantillonnage INT NOT NULL,
    seuil_bas_co2 INT NOT NULL,
    seuil_haut_co2 INT NOT NULL,
    active BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE boitier_qai (
    mac_wifi VARCHAR(17) PRIMARY KEY,
    hostname VARCHAR(100),
    date_dernier_contact DATETIME,
    etat_appairage VARCHAR(50),
    etat_etalonnage VARCHAR(50),
    etat_connexion VARCHAR(50),
    ip VARCHAR(45),
    qualite_signal_wifi INT
);

CREATE TABLE piece (
    id_piece INT AUTO_INCREMENT PRIMARY KEY,
    id_campagne INT NOT NULL,
    mac_wifi_boitier VARCHAR(17) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    batiment VARCHAR(100),
    etage VARCHAR(20),
    description TEXT,

    CONSTRAINT fk_piece_campagne
        FOREIGN KEY (id_campagne)
        REFERENCES campagne_mesure(id_campagne)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_piece_boitier
        FOREIGN KEY (mac_wifi_boitier)
        REFERENCES boitier_qai(mac_wifi)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

CREATE TABLE mesure (
    id_mesure BIGINT AUTO_INCREMENT PRIMARY KEY,
    id_piece INT NOT NULL,
    timestamp_mesure DATETIME NOT NULL,
    co2 INT NOT NULL,
    tvoc INT NOT NULL,
    qualite_air VARCHAR(20) NOT NULL,

    CONSTRAINT fk_mesure_piece
        FOREIGN KEY (id_piece)
        REFERENCES piece(id_piece)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT chk_qualite_air
        CHECK (qualite_air IN ('VERT', 'ORANGE', 'ROUGE'))
);

CREATE TABLE journal_technicien (
    id_journal BIGINT AUTO_INCREMENT PRIMARY KEY,
    id_technicien INT NOT NULL,
    id_campagne INT NULL,
    timestamp_action DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    action VARCHAR(100) NOT NULL,
    detail TEXT,

    CONSTRAINT fk_journal_technicien
        FOREIGN KEY (id_technicien)
        REFERENCES technicien(id_technicien)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_journal_campagne
        FOREIGN KEY (id_campagne)
        REFERENCES campagne_mesure(id_campagne)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);

CREATE INDEX idx_piece_campagne
ON piece(id_campagne);

CREATE INDEX idx_piece_boitier
ON piece(mac_wifi_boitier);

CREATE INDEX idx_mesure_piece_timestamp
ON mesure(id_piece, timestamp_mesure);

CREATE INDEX idx_journal_timestamp
ON journal_technicien(timestamp_action);
