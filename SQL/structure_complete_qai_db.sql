/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-11.8.6-MariaDB, for debian-linux-gnu (x86_64)
--
-- Host: localhost    Database: qai_db
-- ------------------------------------------------------
-- Server version	11.8.6-MariaDB-0+deb13u1 from Debian-log

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Current Database: `qai_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `qai_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */;

USE `qai_db`;

--
-- Table structure for table `boitier_qai`
--

DROP TABLE IF EXISTS `boitier_qai`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `boitier_qai` (
  `mac_wifi` varchar(17) NOT NULL,
  `hostname` varchar(100) DEFAULT NULL,
  `date_dernier_contact` datetime DEFAULT NULL,
  `date_derniere_mesure` datetime DEFAULT NULL,
  `etat_appairage` varchar(50) DEFAULT NULL,
  `etat_etalonnage` varchar(50) DEFAULT NULL,
  `etat_connexion` varchar(50) DEFAULT NULL,
  `ip` varchar(45) DEFAULT NULL,
  `qualite_signal_wifi` int(11) DEFAULT NULL,
  `status_mesure` varchar(32) DEFAULT 'stop',
  `baseline_eco2` int(11) DEFAULT NULL,
  `baseline_tvoc` int(11) DEFAULT NULL,
  `date_dernier_etalonnage` datetime DEFAULT NULL,
  `etat_etalonnage_detail` varchar(50) DEFAULT 'non_etalonne',
  `progression_etalonnage` int(11) DEFAULT NULL,
  `temps_restant_etalonnage_s` int(11) DEFAULT NULL,
  `date_derniere_relance` datetime DEFAULT NULL,
  PRIMARY KEY (`mac_wifi`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `campagne_mesure`
--

DROP TABLE IF EXISTS `campagne_mesure`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `campagne_mesure` (
  `id_campagne` int(11) NOT NULL AUTO_INCREMENT,
  `nom` varchar(150) NOT NULL,
  `adresse` varchar(255) DEFAULT NULL,
  `code_postal` varchar(10) DEFAULT NULL,
  `ville` varchar(100) DEFAULT NULL,
  `date_debut` datetime DEFAULT NULL,
  `date_fin` datetime DEFAULT NULL,
  `frequence_echantillonnage` int(11) NOT NULL,
  `seuil_bas_co2` int(11) NOT NULL,
  `seuil_haut_co2` int(11) NOT NULL,
  `active` tinyint(1) NOT NULL DEFAULT 0,
  `terminee` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id_campagne`),
  CONSTRAINT `chk_campagne_seuils` CHECK (`seuil_bas_co2` < `seuil_haut_co2`),
  CONSTRAINT `chk_campagne_frequence` CHECK (`frequence_echantillonnage` > 0)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `journal_technicien`
--

DROP TABLE IF EXISTS `journal_technicien`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `journal_technicien` (
  `id_journal` bigint(20) NOT NULL AUTO_INCREMENT,
  `id_technicien` int(11) NOT NULL,
  `id_campagne` int(11) DEFAULT NULL,
  `timestamp_action` datetime NOT NULL DEFAULT utc_timestamp(),
  `action` varchar(100) NOT NULL,
  `detail` text DEFAULT NULL,
  PRIMARY KEY (`id_journal`),
  KEY `fk_journal_technicien` (`id_technicien`),
  KEY `fk_journal_campagne` (`id_campagne`),
  KEY `idx_journal_timestamp` (`timestamp_action`),
  CONSTRAINT `fk_journal_campagne` FOREIGN KEY (`id_campagne`) REFERENCES `campagne_mesure` (`id_campagne`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_journal_technicien` FOREIGN KEY (`id_technicien`) REFERENCES `technicien` (`id_technicien`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2347 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `mesure`
--

DROP TABLE IF EXISTS `mesure`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `mesure` (
  `id_mesure` bigint(20) NOT NULL AUTO_INCREMENT,
  `id_piece` int(11) NOT NULL,
  `timestamp_mesure` datetime NOT NULL,
  `co2` int(11) NOT NULL,
  `tvoc` int(11) NOT NULL,
  `qualite_air` varchar(20) NOT NULL,
  PRIMARY KEY (`id_mesure`),
  KEY `idx_mesure_piece_timestamp` (`id_piece`,`timestamp_mesure`),
  CONSTRAINT `fk_mesure_piece` FOREIGN KEY (`id_piece`) REFERENCES `piece` (`id_piece`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `chk_qualite_air` CHECK (`qualite_air` in ('VERT','ORANGE','ROUGE')),
  CONSTRAINT `chk_mesure_co2` CHECK (`co2` >= 0),
  CONSTRAINT `chk_mesure_tvoc` CHECK (`tvoc` >= 0)
) ENGINE=InnoDB AUTO_INCREMENT=9594 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `piece`
--

DROP TABLE IF EXISTS `piece`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `piece` (
  `id_piece` int(11) NOT NULL AUTO_INCREMENT,
  `id_campagne` int(11) NOT NULL,
  `mac_wifi_boitier` varchar(17) DEFAULT NULL,
  `nom` varchar(100) NOT NULL,
  `batiment` varchar(100) DEFAULT NULL,
  `etage` varchar(20) DEFAULT NULL,
  `description` text DEFAULT NULL,
  PRIMARY KEY (`id_piece`),
  UNIQUE KEY `uq_piece_mac_wifi_boitier` (`mac_wifi_boitier`),
  KEY `idx_piece_campagne` (`id_campagne`),
  KEY `idx_piece_boitier` (`mac_wifi_boitier`),
  CONSTRAINT `fk_piece_boitier` FOREIGN KEY (`mac_wifi_boitier`) REFERENCES `boitier_qai` (`mac_wifi`) ON UPDATE CASCADE,
  CONSTRAINT `fk_piece_campagne` FOREIGN KEY (`id_campagne`) REFERENCES `campagne_mesure` (`id_campagne`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `technicien`
--

DROP TABLE IF EXISTS `technicien`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `technicien` (
  `id_technicien` int(11) NOT NULL AUTO_INCREMENT,
  `login` varchar(100) NOT NULL,
  `mot_de_passe_hash` varchar(255) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `role` varchar(50) NOT NULL DEFAULT 'technicien',
  `actif` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_technicien`),
  UNIQUE KEY `login` (`login`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping events for database 'qai_db'
--

--
-- Dumping routines for database 'qai_db'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-05-18 18:03:32
