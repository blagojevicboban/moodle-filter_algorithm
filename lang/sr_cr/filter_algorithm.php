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
 * Strings for component 'filter_algorithm', language 'sr_cr'.
 *
 * @package    filter_algorithm
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['algorithm:broadcast'] = 'Емитуј вежбу уживо да ученици могу да прате';
$string['algorithm:sharework'] = 'Чување сопствене копије вежбе на серверу (приказ разреда, други уређаји)';
$string['algorithm:viewclasswork'] = 'Преглед копија вежбе које су ученици мењали (приказ разреда)';
$string['codeforce'] = 'Користи овај језик за сваки алгоритам, и за оне који су изабрали други';
$string['codelang'] = 'Језик кода';
$string['codelang_help'] = 'Програмски језик генерисаног кода на овом курсу (или категорији, или активности). Алгоритам који је изабрао свој језик задржава га, осим када је укључена следећа опција. Ученик може да промени језик у панелу кода ако језик није закључан; избор се памти за овај курс.';
$string['codelang_inherit'] = 'Као на вишем нивоу (категорија или сајт)';
$string['codelock'] = 'Ученици не могу да промене језик';
$string['filtername'] = 'Приказ алгоритма (Покрени / Корак)';
$string['livebadge'] = 'Уживо';
$string['livebroadcast'] = 'Преноси уживо';
$string['livebroadcaststop'] = 'Заустави пренос';
$string['liveended'] = 'Пренос је завршен.';
$string['livefollow'] = 'Прати наставника';
$string['livefollowers'] = 'прати око {$a}';
$string['livefollowing'] = 'Пратите: {$a}. Дијаграм приказује наставников алгоритам и кораке.';
$string['liveoffer'] = '{$a} приказује овај задатак уживо.';
$string['livereconnecting'] = 'Поновно повезивање…';
$string['livestop'] = 'Престани да пратиш';
$string['livetakecopy'] = 'Узми копију';
$string['pluginname'] = 'Приказ алгоритма (Покрени / Корак)';
$string['privacy:metadata'] = 'Филтер за приказ алгоритама чува на серверу копије вежби које су ученици мењали. Прегледач у свом локалном складишту чува неколико подешавања приказа и, код дијаграма које ученици могу да мењају, ученикову копију алгоритма.';
$string['privacy:metadata:live'] = 'Наставников алгоритам вежбе док је емитује уживо (прати наставника); брише се по завршетку емитовања или после два сата.';
$string['privacy:metadata:live:contextid'] = 'Страница са вежбом';
$string['privacy:metadata:live:program'] = 'Наставников алгоритам';
$string['privacy:metadata:live:timemodified'] = 'Последња измена';
$string['privacy:metadata:live:userid'] = 'Наставник';
$string['privacy:metadata:work'] = 'Последња копија вежбе коју је сваки ученик мењао, да би наставник видео рад разреда док траје, а ученик могао да настави на другом уређају.';
$string['privacy:metadata:work:contextid'] = 'Страница са вежбом.';
$string['privacy:metadata:work:program'] = 'Алгоритам ученика.';
$string['privacy:metadata:work:timemodified'] = 'Када је копија сачувана.';
$string['privacy:metadata:work:userid'] = 'Ученик.';
$string['privacy:path'] = 'Вежбе са алгоритмима';
$string['privacy:pathlive'] = 'Емитовања уживо';
$string['taskcleanupwork'] = 'Обриши старе копије Algorithm вежби';
