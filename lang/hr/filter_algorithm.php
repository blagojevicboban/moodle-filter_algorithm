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
 * Strings for component 'filter_algorithm', language 'hr' (Croatian).
 *
 * @package    filter_algorithm
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['algorithm:broadcast'] = 'Emitiraj vježbu uživo kako bi učenici mogli pratiti';
$string['algorithm:sharework'] = 'Čuvanje vlastite kopije vježbe na serveru (prikaz razreda, drugi uređaji)';
$string['algorithm:viewclasswork'] = 'Pregled kopija vježbe koje su učenici mijenjali (prikaz razreda)';
$string['codeforce'] = 'Koristi ovaj jezik za svaki algoritam, i za one koji su odabrali drugi';
$string['codelang'] = 'Jezik koda';
$string['codelang_help'] = 'Programski jezik generiranog koda na ovom tečaju (ili kategoriji, ili aktivnosti). Algoritam koji je odabrao svoj jezik zadržava ga, osim kada je uključena sljedeća opcija. Učenik može promijeniti jezik u panelu koda ako jezik nije zaključan; izbor se pamti za ovaj tečaj.';
$string['codelang_inherit'] = 'Kao na višem razini (kategorija ili sustav)';
$string['codelock'] = 'Učenici ne mogu promijeniti jezik';
$string['filtername'] = 'Prikaz algoritma (Pokreni / Korak)';
$string['livebadge'] = 'Uživo';
$string['livebroadcast'] = 'Prenosi uživo';
$string['livebroadcaststop'] = 'Zaustavi prijenos';
$string['liveended'] = 'Prijenos je završen.';
$string['livefollow'] = 'Prati nastavnika';
$string['livefollowers'] = 'prati oko {$a}';
$string['livefollowing'] = 'Pratite: {$a}. Uređivač prikazuje nastavnikov kod i korake.';
$string['liveoffer'] = '{$a} prikazuje ovaj primjer uživo.';
$string['livereconnecting'] = 'Ponovno povezivanje…';
$string['livestop'] = 'Prestani pratiti';
$string['livetakecopy'] = 'Uzmi kopiju';
$string['pluginname'] = 'Prikaz algoritma (Pokreni / Korak)';
$string['privacy:metadata'] = 'Filter za prikaz algoritama čuva na serveru kopije vježbi koje su učenici mijenjali. Preglednik u svom lokalnom spremištu čuva nekoliko postavki prikaza i, kod dijagrama koje učenici mogu mijenjati, učenikovu kopiju algoritma.';
$string['privacy:metadata:live'] = 'Nastavnikov algoritam vježbe dok je emitira uživo (prati nastavnika); briše se nakon završetka emitiranja ili nakon dva sata.';
$string['privacy:metadata:live:contextid'] = 'Stranica s vježbom';
$string['privacy:metadata:live:program'] = 'Nastavnikov algoritam';
$string['privacy:metadata:live:timemodified'] = 'Posljednja izmjena';
$string['privacy:metadata:live:userid'] = 'Nastavnik';
$string['privacy:metadata:work'] = 'Posljednja kopija vježbe koju je svaki učenik mijenjao, da bi nastavnik vidio rad razreda dok traje, a učenik mogao nastaviti na drugom uređaju.';
$string['privacy:metadata:work:contextid'] = 'Stranica s vježbom.';
$string['privacy:metadata:work:program'] = 'Algoritam učenika.';
$string['privacy:metadata:work:timemodified'] = 'Kada je kopija spremljena.';
$string['privacy:metadata:work:userid'] = 'Učenik.';
$string['privacy:path'] = 'Vježbe s algoritmima';
$string['privacy:pathlive'] = 'Emitiranja uživo';
$string['taskcleanupwork'] = 'Obriši stare kopije Algorithm vježbi';
