<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB; // <--- IMPORTANT : NE PAS OUBLIER
use Illuminate\Support\Carbon;      // <--- IMPORTANT : NE PAS OUBLIER

class SpecialtySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $now = Carbon::now();

        $data = [
            [1, 'ONCOLOGIA CLINICA'], [2, 'ORTOPEDIA Y TRAUMATOLOGIA'], [3, 'GINECOLOGIA Y OBSTETRICIA'],
            [5, 'PEDIATRIA'], [6, 'CIRUGIA GENERAL'], [7, 'NEUROLOGIA'], [8, 'NEFROLOGIA'],
            [10, 'ALERGOLOGIA'], [11, 'ANESTESIOLOGIA'], [12, 'CARDIOLOGIA'], [13, 'ENDOCRINOLOGIA'],
            [14, 'GERIATRIA'], [15, 'HEMATOLOGIA'], [17, 'INFECTOLOGIA'], [18, 'MEDICINA FAMILIAR '],
            [19, 'MEDICINA INTERNA'], [20, 'MEDICINA LEGAL Y FORENSE'], [21, 'NEUMOLOGIA'],
            [23, 'PSIQUIATRIA'], [24, 'MEDICINA FISICA Y REHABILITACION'], [25, 'REUMATOLOGIA'],
            [26, 'MAXILOFACIAL'], [28, 'CIRUGIA PEDIATRICA'], [29, 'CIRUGIA PLASTICA'],
            [30, 'CIRUGIA TORACICA'], [31, 'NEUROCIRUGIA'], [32, 'OFTALMOLOGIA'], [33, 'UROLOGIA'],
            [38, 'NUTRICION'], [39, 'GINECOLOGIA ONCOLOGICA '], [47, 'DIABETES'], [49, 'DIABETOLOGIA'],
            [50, 'PODOLOGIA'], [51, 'OTORRINOLARINGOLOGIA '], [53, 'ONCOLOGIA QUIRURGICA'],
            [54, 'NEONATOLOGIA'], [55, 'ODONTOLOGIA'], [56, 'MEDICINA CRITICA'], [57, 'EMERGENCIOLOGIA'],
            [59, 'sonografia'], [60, 'UROGRAFIA'], [61, 'DERMATOLOGO'], [62, 'GINECOENDOCRINO'],
            [63, 'GASTROENTEROLOGO'], [64, 'DOPPLE'], [65, 'COLON BARITADO'], [66, 'SERIE GASTRODUODENAL'],
            [70, 'TOMOGRAFIA'], [72, 'TRANSITO INTESTINAL'], [80, 'PEDIATRA ENDOCRINOLOGA'],
            [81, 'ALERGISTA'], [82, 'CIRUJANO VASCULAR'], [83, 'FISIOTERAPIA '], [87, 'OPTOMETRA'],
            [88, 'ANESTESIOLOGO-INTENSIVISTA'], [89, 'MEDICINA REGENERATIVA, FUNCIONAL Y ANTI-AGING'],
            [90, 'TRASTORNOS DEL SUEÑO'], [91, 'CIRUJANO VASCULAR Y ENDOVASCULAR'],
            [92, 'NUTRICION, MEDICINA INTERNA, CONTROL PRENATAL '], [93, 'MEDICINA GENERAL '],
            [94, 'SALUD OCUPACIONAL '], [95, 'FISIOTERAPEUTE '], [96, 'PSICOLOGIA '],
            [97, 'CIRUJANO-COLOPROTOLOGO'], [98, 'Optometrista'], [99, 'BIOANALISTA'],
            [100, 'CONSEJERIA'], [101, 'RADIOLOGÍA '], [102, 'LABORATORIO'],
            [103, 'ORTOPEDIA-MEDICINA DEPORTIVA '], [104, 'CIRUGIA DE MANO'], [105, 'INTENSIVISTA '],
            [106, 'OBSTETRA-GINECOLOGO, MEDICINA MATERNO FETAL'], [107, 'TERAPIA FISICA OCUPACIONAL '],
            [108, 'TERAPIA DEL HABLA '], [109, 'MEDICO FAMILIAR-INTERNISTA'], [110, 'GINECOLOGIA-MASTOLOGIA '],
            [111, 'MEDICO FAMILIAR-UROLOGO'], [112, 'CARDIOLOGO-PEDIATRA'], [113, 'CIRUJANO  BARIATRICO'],
            [114, 'CIRUJANA ONCOLOGA '], [115, 'IMAGENES'], [116, 'ECOCARDIOGRAFISTA '],
            [117, 'CIRUGIA GENERAL/LAPAROSCOPIA AVANZADA METABOLICA '],
            [118, 'CIRUGÍA DE MANO Y CODO-MICROCIRUGÍA '], [119, 'CIRUJANA COLOPROCTOLOGA'],
            [120, 'PSICOLOGA PEDIATRA '], [121, 'Internista- Gastroenterólogo- Endoscopista'],
            [122, 'Médico Radióloga| Médico Estético| Tricóloga Clínica'],
            [123, 'PEDIATRA-GASTROENTEROLOGA '], [124, 'Neuropsicología'], [125, 'Fonoaudiología'],
            [126, 'Trastornos del Aprendizaje'], [127, 'CIRUJANO CARDIOVASCULAR '],
        ];

        $insert = array_map(function ($item) use ($now) {
            return [
                'id' => $item[0],
                'name' => $item[1],
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }, $data);

        // Insertion par paquets de 50 pour la performance
        foreach (array_chunk($insert, 50) as $chunk) {
            DB::table('specialties')->insert($chunk);
        }

        // Correction de la séquence PostgreSQL pour les futurs IDs
        DB::statement("SELECT setval('specialties_id_seq', (SELECT MAX(id) FROM specialties))");
    }
}