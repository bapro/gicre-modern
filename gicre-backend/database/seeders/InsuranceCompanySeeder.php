<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class InsuranceCompanySeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            [1, 'MAPFRE SALUD ARS ', '585322986.jpg', 101761581, 'rtyrt', 'gdfg.prophete123@gmail.com', 'rtyrt', '2025-01-28 13:26:14', '2023-10-06 20:36:52', 0, '6266b290-3968-4602-32f2-08dd3ed25386'],
            [3, 'BMI SEGURO', '192178100.png', 6765, '(456) 454-646', 'sdfmdsfisFelizsdfvas19@hotmail.com', 'sdfdsfsfs', '2025-01-28 13:26:38', '2019-11-01 20:01:39', 0, '72d34fc1-2010-4f25-48cc-08dd3eca48e4'],
            [11, 'PRIVADO', '', 0, '', '', '', '2025-01-28 13:26:58', '2018-06-19 04:00:00', 0, '47a5846b-d7b7-4640-e027-08dd3c6f4236'],
            [16, 'APS ARS', '1742600088.png', 101788682, '8095407270', 'RECLAMACIONES@APSARS.COM.DO', 'Av. Lope de Vega 19, Santo Domingo', '2025-01-28 13:27:19', '2019-10-11 14:31:16', 0, 'd76416c8-a308-438b-32f4-08dd3ed25386'],
            [15, 'PRIMERA DE HUMANO', '199112421.png', 101864427, '8094763535', 'RECLAMACIONES@humano.com.do', 'Av. Lope de Vega 36, Santo Domingo', '2025-01-28 13:27:39', '2020-01-28 16:09:32', 0, 'c0282e2c-30d2-4fbe-bc79-08dd3eceb91e'],
            [17, 'ARS CMD', '57522242.png', 401501015, '8095555555', 'RECLAMACIONES@CMD.COM.DO', 'Calle Ing Huáscar Tejada, Santo Domingo', '2025-01-28 13:28:00', '2024-05-01 16:03:00', 0, '5adec0e0-9369-43f9-bc7a-08dd3eceb91e'],
            [18, 'ARS RESERVAS', '1202145947.jpg', 430089885, '(809) 334-5505', 'RECLAMACIONES@ARSRESERVAS.COM.DO', 'CALLE DESIDERIO ARIAS #75, SANTO DOMINGO', '2025-01-28 13:28:19', '2020-01-15 21:14:15', 0, '2109a72d-09bd-4249-9ad2-08dd361882f6'],
            [19, 'ARS YUNEN', '813403678.jpg', 101875887, '(809) 334-3030', 'RECLAMACIONES@arsyunen.com.do', '4to Piso, Avenida Abraham Lincoln 849, Santo Domingo', '2025-01-28 13:28:39', '2024-04-24 13:50:53', 0, 'b64b2042-047b-422f-3ed0-08dd3ecef198'],
            [20, 'ARS ASEMAP', '78811120.jpg', 101687827, '(829) 567-5000', 'RECLAMACIONES@arsasemap', 'Calle del Seminario 60, Santo Domingo', '2025-01-28 13:28:57', '2023-10-06 20:36:17', 0, 'd49695e8-d99a-489e-48cf-08dd3eca48e4'],
            [21, 'ARS BANCO CENTRAL ', '1721506694.png', 430027715, '(809) 221-9111', 'servicioalcliente@arsplansalud.org.do', 'tiradente esq.mexico ', '2025-01-28 13:29:18', '2023-10-06 20:35:56', 0, 'e52153bb-01e2-405f-82c9-08dd3628cea8'],
            [22, 'ARS CONSTITUCION ', '105910052.png', 7, '(809) 472-3999', 'RECLAMACIONES@Arsconstitucion.com.do', 'Calle del Seminario 55, Santo Domingo', '2025-01-28 13:29:37', '2023-10-06 20:35:25', 0, '47a97084-245d-4897-32f6-08dd3ed25386'],
            [23, 'ARS FUTURO', '958313276.jpg', 101557542, '8096861218', 'RECLAMACIONES@Arsfuturo.com.do', 'Calle Juan Sánchez Ramírez 19, Santo Domingo 10205', '2025-01-28 13:29:58', '2020-02-28 15:55:42', 0, '1f90f076-fa18-4de9-9ad4-08dd361882f6'],
            [24, 'ARS GMA', '1336338449.jpg', 101024097, '8096854620', 'RECLAMACIONES@ARSGMA.COM.DO', 'Av. LINCOLN ', '2025-01-28 13:30:23', '2024-05-01 14:03:41', 0, '76153973-9d5c-47f0-3ed3-08dd3ecef198'],
            [25, 'ARS UNIVERSAL ', '1812235747.jpg', 124005604, '8095447111', 'RECLAMACIONES@ARSUNIVERSAL.COM', 'Av. Winston Churchill 1100, Santo Domingo', '2026-01-30 23:54:12', '2026-01-31 00:54:12', 0, '3102a093-e546-4bea-82ca-08dd3628cea8'],
            [26, 'SENASA (SUBSIDIADO)', '1208316423.jpg', 401516454, '8097323821', 'SENASA@SENASA.GOV.DO', 'SSSSSSSSSS', '2025-01-28 13:31:01', '2022-01-03 12:47:14', 0, 'c5b7cac2-6cea-41c0-32f7-08dd3ed25386'],
            [27, 'SENASA (CONTRIBUTIVO)', '61214559.jpg', 401516454, '8093211234', 'SENASA@gmail.com', 'tiradente', '2025-01-28 13:31:20', '2023-10-09 19:29:48', 0, '5ad29291-f408-4e9a-bd50-08dd3c6f552b'],
            [28, 'ARS SEMMA', '251197834.jpg', 401052662, '8096886646', 'ARSSEMMA@GMAIL.COM', 'GAZCUE', '2025-01-28 13:31:39', '2024-05-01 13:55:48', 0, 'f70bf3e2-5a24-42b6-9ad7-08dd361882f6'],
            [29, 'ARS HUMANO', '1265465348.png', 102017174, '8094753535', 'ARSHUMANO@GMAIL.COM', 'LOPEZ DE VEGA', '2025-01-28 13:31:58', '2023-10-06 20:34:56', 0, '01ab0978-8d88-4ad4-82cc-08dd3628cea8'],
            [30, 'ARS METASALUD', '1413096503.png', 124032423, '(809) 688-2020', 'ARSMETASALUD@GMAIL.COM', 'AV. Independencia, esquina, Calle Benito Monción', '2025-01-28 13:32:19', '2020-02-28 14:40:45', 0, '10c09b30-cbc0-4a9e-9ad8-08dd361882f6'],
            [31, 'ARS RENACER', '2020425679.jpg', 8766, '(809) 733-6408', 'ARSRENACER@GMAIL.COM', 'Avenida de la Vega Real esq. Camino Chiquito. Plaza Botanika, Camino Chiquito', '2025-01-28 13:32:39', '2020-01-10 04:03:40', 0, '3a92cc1e-a1a0-4283-32fa-08dd3ed25386'],
            [32, 'ARS SENASA PENSIONADO', '1814915762.png', 401516454, '809-701-3821', 'SENASAPENSIONADO@GMAIL.COM', 'Calle Padre Boil', '2025-01-28 13:32:58', '2023-10-09 19:22:40', 0, '110d816e-d41d-4d00-ebfc-08dd3eccb973'],
            [33, 'ABEL GONZALEZ', '1283611896.png', 555, '(809) 685-7940', 'ARSSIMAG@GMAIL.COM', 'Calle B. Pichardo 3', '2026-01-30 14:26:39', '2026-01-30 15:26:39', 0, '6165811e-473b-4d2a-ebfd-08dd3eccb973'],
            [34, 'SERVICIOS MEDICOS UASD', '319334065.png', 430059277, '(809) 221-3040', 'ARSUASD@GMAIL.COM', 'Calle Juan Sánchez Ramírez', '2025-01-28 13:33:37', '2024-05-01 14:06:38', 0, '930ba4ed-f750-4d31-3ed7-08dd3ecef198'],
            [35, 'ARS MONUMENTAL', '1053478163.png', 6655, '(809) 683-0433', 'ARSMONUMENTAL@GMAIL.COM', 'Edificio In Tempo, Calle Max Henríquez Ureña 459', '2025-01-28 13:33:56', '2020-01-10 04:01:01', 0, '636638d8-b501-4d03-48d4-08dd3eca48e4'],
            [36, 'WORLDWIDE', '179601927.jpg', 130041889, '8095087447', 'WORLDWIDE@GMAIL.COM', 'SSSS', '2026-02-10 21:49:50', '2026-02-10 22:49:50', 0, 'e1e9645c-3a7c-475b-9adb-08dd361882f6'],
            [37, 'AETNA', '1090765786.png', 125487777, '855555888777', 'AETNA@GMAIL.COM', 'SSEEE', '2025-01-28 13:34:49', '2020-01-10 03:43:55', 0, '59d999b5-3d49-4018-9adc-08dd361882f6'],
            [38, 'ARS HUMANO(PLATINIUM)', '1418242549.png', 102017174, '8098888888888', 'ARSHUMANOP@GMAIL.COM', 'LOPEZ DE VEGA', '2025-01-28 13:35:09', '2020-01-28 17:29:00', 0, 'ba6e59e3-21c4-4e46-48d6-08dd3eca48e4'],
            [39, 'IDOPPRIL ', '891746037.jpg', 99999, '8095632757', 'IDOPPRIL@GMAIL.COM', 'Calle 43 No. 18 esquina calle coronel Rafael Fernández ', '2025-01-28 13:35:27', '2019-12-16 21:35:38', 0, '692df632-2f95-4b30-ebff-08dd3eccb973'],
            [40, 'SENASA (LARIMAR)', '365563291.jpg', 401516454, '(809) 701-3821', 'LARIMAR@SENASA.GOV.DO', 'Av. 27 de Febrero #232, Santo Domingo', '2023-10-06 20:41:20', '2023-10-06 20:41:20', 0, null],
            [41, 'JUST RESERVAS ', '1573052692.png', 101874503, '80995555550', 'RESERVBA@SERV.COM', 'SS', '2025-01-28 13:36:20', '2022-10-03 14:49:38', 0, 'e5cef27c-d257-428d-48d8-08dd3eca48e4'],
            [43, 'UNIVERSAL EXCLUSIVO ', '266183009.png', 1, '1', 'clientes@universal.com.do', '1', '2025-11-15 22:31:54', '2025-11-15 23:31:28', 0, 'acf996f2-5cd2-4c57-a503-08de23e01658'],
            [44, 'Swedish Match Dominicana', '32683837.jpeg', 130435091, ' (809) 575-4300', '', 'Santiago de los Caballeros 51000', '2025-09-26 00:08:20', '2025-09-26 00:08:20', 0, null],
            [45, 'PRIMERA ARS (PYP)', '1731122756.png', 101864427, '8094763535', 'RECLAMACIONES@humano.com.do', 'Av. Lope de Vega 36, Santo Domingo', '2025-10-06 12:07:40', '2025-10-06 12:07:40', 0, null],
            [46, 'SENASA PREMIUM', '82067329.png', 0, '', '', '', '2026-02-17 16:34:21', '2026-02-17 17:34:21', 0, null],
            [47, 'SENASA MAXIMO', '516532987.png', 0, '0', 'MAXIMO@GMAIL.COM', '', '2026-03-04 23:13:50', '2026-03-04 23:13:50', 0, null],
            [48, 'SENASA ESPECIAL ', '332183045.png', 401516454, '8093211234', '', '', '2026-04-24 21:15:17', '2026-04-24 21:15:17', 0, null],
        ];

        foreach ($data as $row) {
            DB::table('insurance_companies')->insert([
                'id'             => $row[0],
                'title'          => $row[1],
                'logo'           => $row[2],
                'rnc'            => $row[3],
                'tel'            => $row[4],
                'email'          => $row[5],
                'direccion'      => $row[6],
                'inserted_by'    => 1, // Utilisateur 1 existant
                'updated_by'     => 1, // Utilisateur 1 existant
                'inserted_time'  => $row[7],
                'updated_time'   => $row[8],
                'activate'       => (bool)$row[9],
                'ADMInsuranceID' => $row[10], // Changé en ADM pour correspondre à votre DB
                'created_at'     => $row[7],
                'updated_at'     => $row[8],
            ]);
        }

        // Calibrer la séquence PostgreSQL
        DB::statement("SELECT setval('insurance_companies_id_seq', (SELECT MAX(id) FROM insurance_companies))");
    }
}