-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 28, 2025 at 06:33 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET FOREIGN_KEY_CHECKS=0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `gacoan`
--
CREATE DATABASE IF NOT EXISTS `gacoan` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `gacoan`;

-- --------------------------------------------------------

--
-- Table structure for table `bom`
--

DROP TABLE IF EXISTS `bom`;
CREATE TABLE `bom` (
  `id_bom` varchar(255) NOT NULL,
  `id_produk` varchar(255) NOT NULL,
  `nama_bom` varchar(255) NOT NULL,
  `versi_bom` varchar(255) NOT NULL,
  `created_at` date NOT NULL,
  `status_bom` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bom`
--

INSERT INTO `bom` (`id_bom`, `id_produk`, `nama_bom`, `versi_bom`, `created_at`, `status_bom`) VALUES
('BOM001', 'GCA014', 'EC', 'V1', '2025-10-28', 'Tersedia'),
('BOM002', 'GCA001', 'EGW', 'V1', '2025-10-28', 'Tersedia'),
('BOM003', 'GCA004', 'EPC', 'V1', '2025-10-28', 'Tersedia'),
('BOM004', 'GCA003', 'ESB', 'V1', '2025-10-28', 'Tersedia'),
('BOM005', 'GCA009', 'ST', 'V1', '2025-10-28', 'Tersedia'),
('BOM006', 'GCA002', 'ETY', 'V1', '2025-10-28', 'Tersedia'),
('BOM007', 'GCA006', 'LT', 'V1', '2025-10-28', 'Tersedia'),
('BOM008', 'GCA015', 'MA', 'V1', '2025-10-28', 'Tersedia'),
('BOM009', 'GCA016', 'MS1', 'V1', '2025-10-28', 'Tersedia'),
('BOM010', 'GCA017', 'MS2', 'V1', '2025-10-28', 'Tersedia'),
('BOM011', 'GCA018', 'MS3', 'V1', '2025-10-28', 'Tersedia'),
('BOM012', 'GCA019', 'MS4', 'V1', '2025-10-28', 'Tersedia'),
('BOM013', 'GCA020', 'MS5', 'Versi 1', '2025-10-28', 'Tersedia');

-- --------------------------------------------------------

--
-- Table structure for table `detail_bom`
--

DROP TABLE IF EXISTS `detail_bom`;
CREATE TABLE `detail_bom` (
  `id_detailbom` varchar(255) NOT NULL,
  `id_bom` varchar(255) NOT NULL,
  `id_komponen` varchar(255) NOT NULL,
  `jumlah_dibutuhkan` int(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `detail_bom`
--

INSERT INTO `detail_bom` (`id_detailbom`, `id_bom`, `id_komponen`, `jumlah_dibutuhkan`) VALUES
('DTB001', 'BOM001', 'KMP002', 150),
('DTB002', 'BOM001', 'KMP008', 50),
('DTB003', 'BOM001', 'KMP021', 100),
('DTB004', 'BOM001', 'KMP001', 50),
('DTB005', 'BOM002', 'KMP002', 100),
('DTB006', 'BOM002', 'KMP013', 100),
('DTB007', 'BOM002', 'KMP015', 50),
('DTB008', 'BOM002', 'KMP014', 50),
('DTB009', 'BOM002', 'KMP016', 50),
('DTB010', 'BOM002', 'KMP021', 100),
('DTB011', 'BOM003', 'KMP002', 100),
('DTB012', 'BOM003', 'KMP013', 150),
('DTB013', 'BOM003', 'KMP014', 50),
('DTB014', 'BOM003', 'KMP016', 50),
('DTB015', 'BOM003', 'KMP001', 50),
('DTB016', 'BOM004', 'KMP002', 200),
('DTB017', 'BOM004', 'KMP013', 100),
('DTB018', 'BOM004', 'KMP021', 100),
('DTB019', 'BOM005', 'KMP002', 200),
('DTB020', 'BOM005', 'KMP011', 50),
('DTB021', 'BOM005', 'KMP021', 100),
('DTB022', 'BOM006', 'KMP002', 150),
('DTB023', 'BOM006', 'KMP014', 50),
('DTB024', 'BOM006', 'KMP013', 100),
('DTB025', 'BOM006', 'KMP021', 200),
('DTB026', 'BOM007', 'KMP022', 50),
('DTB027', 'BOM007', 'KMP002', 250),
('DTB028', 'BOM007', 'KMP021', 100),
('DTB029', 'BOM008', 'KMP003', 150),
('DTB030', 'BOM008', 'KMP018', 2),
('DTB031', 'BOM008', 'KMP017', 1),
('DTB032', 'BOM008', 'KMP020', 25),
('DTB033', 'BOM008', 'KMP019', 1),
('DTB034', 'BOM009', 'KMP003', 200),
('DTB035', 'BOM009', 'KMP004', 25),
('DTB036', 'BOM009', 'KMP018', 2),
('DTB037', 'BOM009', 'KMP020', 25),
('DTB038', 'BOM009', 'KMP017', 1),
('DTB039', 'BOM009', 'KMP019', 1),
('DTB040', 'BOM010', 'KMP020', 25),
('DTB041', 'BOM010', 'KMP003', 200),
('DTB042', 'BOM010', 'KMP004', 50),
('DTB043', 'BOM010', 'KMP018', 2),
('DTB044', 'BOM010', 'KMP017', 1),
('DTB045', 'BOM011', 'KMP003', 200),
('DTB046', 'BOM011', 'KMP017', 1),
('DTB047', 'BOM011', 'KMP019', 1),
('DTB048', 'BOM011', 'KMP004', 150),
('DTB049', 'BOM011', 'KMP018', 2),
('DTB050', 'BOM012', 'KMP003', 200),
('DTB051', 'BOM012', 'KMP017', 1),
('DTB052', 'BOM012', 'KMP020', 25),
('DTB053', 'BOM012', 'KMP019', 1),
('DTB054', 'BOM012', 'KMP004', 175),
('DTB055', 'BOM012', 'KMP018', 2),
('DTB056', 'BOM013', 'KMP017', 1);

-- --------------------------------------------------------

--
-- Table structure for table `detail_transaksi`
--

DROP TABLE IF EXISTS `detail_transaksi`;
CREATE TABLE `detail_transaksi` (
  `id_detail` varchar(255) NOT NULL,
  `id_transaksi` varchar(255) NOT NULL,
  `id_produk` varchar(255) NOT NULL,
  `id_bom` varchar(255) NOT NULL,
  `jumlah` int(255) NOT NULL,
  `harga_satuan` int(255) NOT NULL,
  `subtotal` int(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `detail_transaksi`
--

INSERT INTO `detail_transaksi` (`id_detail`, `id_transaksi`, `id_produk`, `id_bom`, `jumlah`, `harga_satuan`, `subtotal`) VALUES
('DTRX001', 'TRX001', 'GCA014', 'BOM001', 1, 8500, 8500),
('DTRX002', 'TRX001', 'GCA001', 'BOM002', 1, 10000, 10000),
('DTRX003', 'TRX002', 'GCA014', 'BOM001', 1, 8500, 8500),
('DTRX004', 'TRX002', 'GCA001', 'BOM002', 1, 10000, 10000),
('DTRX005', 'TRX003', 'GCA003', 'BOM004', 3, 6000, 18000),
('DTRX006', 'TRX003', 'GCA004', 'BOM003', 3, 10000, 30000);

-- --------------------------------------------------------

--
-- Table structure for table `komponen`
--

DROP TABLE IF EXISTS `komponen`;
CREATE TABLE `komponen` (
  `id_komponen` varchar(255) NOT NULL,
  `nama_komponen` varchar(255) NOT NULL,
  `jumlah` int(255) NOT NULL,
  `created_at` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `komponen`
--

INSERT INTO `komponen` (`id_komponen`, `nama_komponen`, `jumlah`, `created_at`) VALUES
('KMP001', 'Gula', 750, '2025-10-28'),
('KMP002', 'Air', 98600, '2025-10-28'),
('KMP003', 'Mie', 5000000, '2025-10-28'),
('KMP004', 'Sambal', 5000000, '2025-10-28'),
('KMP005', 'Air Kemasan', 100000, '2025-10-28'),
('KMP006', 'Bubuk Thai Tea', 1000, '2025-10-28'),
('KMP007', 'Bubuk Thai Green Tea', 1000, '2025-10-28'),
('KMP008', 'Bubuk Coklat', 900, '2025-10-28'),
('KMP009', 'Bubuk Vanilla Latte', 1000, '2025-10-28'),
('KMP010', 'Bubuk Tea Tarik', 1000, '2025-10-28'),
('KMP011', 'Tea Celup', 1000, '2025-10-28'),
('KMP012', 'Bubuk Orange', 1000, '2025-10-28'),
('KMP013', 'Sirup', 50, '2025-10-28'),
('KMP014', 'Mutiara', 750, '2025-10-28'),
('KMP015', 'Belimbing', 900, '2025-10-28'),
('KMP016', 'Mutiara Panjang', 750, '2025-10-28'),
('KMP017', 'Beef', 1000, '2025-10-28'),
('KMP018', 'Pangsit Goreng', 1000, '2025-10-28'),
('KMP019', 'Daun', 1000, '2025-10-28'),
('KMP020', 'Bawang Goreng', 1000, '2025-10-28'),
('KMP021', 'ES Batu', 9300, '2025-10-28'),
('KMP022', 'Bubuk Lemon Tea', 1000, '2025-10-28');

-- --------------------------------------------------------

--
-- Table structure for table `produk`
--

DROP TABLE IF EXISTS `produk`;
CREATE TABLE `produk` (
  `id_produk` varchar(255) NOT NULL,
  `nama_produk` varchar(255) NOT NULL,
  `harga_produk` int(255) NOT NULL,
  `created_at` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `produk`
--

INSERT INTO `produk` (`id_produk`, `nama_produk`, `harga_produk`, `created_at`) VALUES
('GCA001', 'Es Genderuwo', 10000, '2025-10-28 19:18:09'),
('GCA002', 'Es Tuyul', 6000, '2025-10-28 19:18:20'),
('GCA003', 'Es Sundel Bolong', 6000, '2025-10-28 19:18:30'),
('GCA004', 'Es Pocong', 10000, '2025-10-28 19:18:38'),
('GCA005', 'Mineral', 5000, '2025-10-28 19:18:48'),
('GCA006', 'Lemon Tea', 6000, '2025-10-28 19:19:01'),
('GCA007', 'Milo', 9000, '2025-10-28 19:19:11'),
('GCA008', 'Orange', 5000, '2025-10-28 19:19:21'),
('GCA009', 'Es Tea', 5000, '2025-10-28 19:19:27'),
('GCA010', 'Tea Tarik', 7000, '2025-10-28 19:19:37'),
('GCA011', 'Vanilla Latte', 9000, '2025-10-28 19:19:48'),
('GCA012', 'Thai Tea', 8500, '2025-10-28 19:19:59'),
('GCA013', 'Thai Green Tea', 8500, '2025-10-28 19:20:12'),
('GCA014', 'Es Coklat', 8500, '2025-10-28 19:20:25'),
('GCA015', 'Mie Angel', 10000, '2025-10-28 19:20:46'),
('GCA016', 'Mie Setan Lv 1', 10000, '2025-10-28 19:21:21'),
('GCA017', 'Mie Setan Lv 2', 10000, '2025-10-28 19:21:26'),
('GCA018', 'Mie Setan Lv 3', 10000, '2025-10-28 19:21:31'),
('GCA019', 'Mie Setan Lv 4', 10000, '2025-10-28 19:21:36'),
('GCA020', 'Mie Setan Lv 5', 10900, '2025-10-28 19:21:46'),
('GCA021', 'Mie Setan Lv 6', 10900, '2025-10-28 19:21:56');

-- --------------------------------------------------------

--
-- Table structure for table `transaksi`
--

DROP TABLE IF EXISTS `transaksi`;
CREATE TABLE `transaksi` (
  `id_transaksi` varchar(255) NOT NULL,
  `customer` varchar(255) NOT NULL,
  `total_harga` int(255) NOT NULL,
  `status_pesanan` varchar(255) NOT NULL,
  `status_pembayaran` varchar(255) NOT NULL,
  `created_at` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `transaksi`
--

INSERT INTO `transaksi` (`id_transaksi`, `customer`, `total_harga`, `status_pesanan`, `status_pembayaran`, `created_at`) VALUES
('TRX001', 'x', 18500, 'PESANAN DIPROSES', 'LUNAS', '2025-10-29'),
('TRX002', 'x', 18500, 'PESANAN DIPROSES', 'LUNAS', '2025-10-29'),
('TRX003', 'Rahayu', 48000, 'MENUNGGU PEMBAYARAN', 'BELUM MELAKUKAN PEMBAYARAN', '2025-10-29');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bom`
--
ALTER TABLE `bom`
  ADD PRIMARY KEY (`id_bom`);

--
-- Indexes for table `detail_bom`
--
ALTER TABLE `detail_bom`
  ADD PRIMARY KEY (`id_detailbom`);

--
-- Indexes for table `detail_transaksi`
--
ALTER TABLE `detail_transaksi`
  ADD PRIMARY KEY (`id_detail`);

--
-- Indexes for table `komponen`
--
ALTER TABLE `komponen`
  ADD PRIMARY KEY (`id_komponen`);

--
-- Indexes for table `produk`
--
ALTER TABLE `produk`
  ADD PRIMARY KEY (`id_produk`);

--
-- Indexes for table `transaksi`
--
ALTER TABLE `transaksi`
  ADD PRIMARY KEY (`id_transaksi`);
SET FOREIGN_KEY_CHECKS=1;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
