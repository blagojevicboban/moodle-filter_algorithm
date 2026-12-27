<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Strings for component 'filter_algorithm', language 'bs' (Bosnian).
 *
 * @package    filter_algorithm
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['algorithm:broadcast'] = 'Emituj vježbu uživo da učenici mogu pratiti';
$string['algorithm:sharework'] = 'Čuvanje vlastite kopije vježbe na serveru (prikaz razreda, drugi uređaji)';
$string['algorithm:viewclasswork'] = 'Pregled kopija vježbe koje su učenici mijenjali (prikaz razreda)';
$string['codeforce'] = 'Koristi ovaj jezik za svaki algoritam, i za one koji su izabrali drugi';
$string['codelang'] = 'Jezik koda';
$string['codelang_help'] = 'Programski jezik generisanog koda na ovom kursu (ili kategoriji, ili aktivnosti). Algoritam koji je izabrao svoj jezik zadržava ga, osim kada je uključena sljedeća opcija. Učenik može da promijeni jezik u panelu koda ako jezik nije zaključan; izbor se pamti za ovaj kurs.';
$string['codelang_inherit'] = 'Kao na višem nivou (kategorija ili sajt)';
$string['codelock'] = 'Učenici ne mogu da promijene jezik';
$string['filtername'] = 'Prikaz algoritma (Pokreni / Korak)';
$string['livebadge'] = 'Uživo';
$string['livebroadcast'] = 'Prenosi uživo';
$string['livebroadcaststop'] = 'Zaustavi prenos';
$string['liveended'] = 'Prenos je završen.';
$string['livefollow'] = 'Prati nastavnika';
$string['livefollowers'] = 'prati oko {$a}';
$string['livefollowing'] = 'Pratite: {$a}. Editor prikazuje nastavnikov kod i korake.';
$string['liveoffer'] = '{$a} prikazuje ovaj primjer uživo.';
$string['livereconnecting'] = 'Ponovno povezivanje…';
$string['livestop'] = 'Prestani pratiti';
$string['livetakecopy'] = 'Uzmi kopiju';
$string['pluginname'] = 'Prikaz algoritma (Pokreni / Korak)';
$string['privacy:metadata'] = 'Filter za prikaz algoritama čuva na serveru kopije vježbi koje su učenici mijenjali. Preglednik u svom lokalnom skladištu čuva nekoliko podešavanja prikaza i, kod dijagrama koje učenici mogu da mijenjaju, učenikovu kopiju algoritma.';
$string['privacy:metadata:live'] = 'Nastavnikov algoritam vježbe dok je emituje uživo (prati nastavnika); briše se po završetku emitovanja ili nakon dva sata.';
$string['privacy:metadata:live:contextid'] = 'Stranica sa vježbom';
$string['privacy:metadata:live:program'] = 'Nastavnikov algoritam';
$string['privacy:metadata:live:timemodified'] = 'Posljednja izmjena';
$string['privacy:metadata:live:userid'] = 'Nastavnik';
$string['privacy:metadata:work'] = 'Posljednja kopija vježbe koju je svaki učenik mijenjao, da bi nastavnik vidio rad razreda dok traje, a učenik mogao da nastavi na drugom uređaju.';
$string['privacy:metadata:work:contextid'] = 'Stranica sa vježbom.';
$string['privacy:metadata:work:program'] = 'Algoritam učenika.';
$string['privacy:metadata:work:timemodified'] = 'Kada je kopija sačuvana.';
$string['privacy:metadata:work:userid'] = 'Učenik.';
$string['privacy:path'] = 'Vježbe sa algoritmima';
$string['privacy:pathlive'] = 'Emitovanja uživo';
$string['taskcleanupwork'] = 'Obriši stare kopije Algorithm vježbi';
