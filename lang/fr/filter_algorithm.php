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
 * Strings for component 'filter_algorithm', language 'fr' (French).
 *
 * @package    filter_algorithm
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['algorithm:broadcast'] = 'Diffuser un exercice en direct pour que les élèves puissent suivre';
$string['algorithm:sharework'] = 'Garder sa propre copie d\'un exercice sur le serveur (vue de la classe, autres appareils)';
$string['algorithm:viewclasswork'] = 'Voir les copies d\'un exercice modifiées par les élèves (vue de la classe)';
$string['codeforce'] = 'Utiliser ce langage pour chaque algorithme, même pour ceux qui en ont choisi un autre';
$string['codelang'] = 'Langage du code';
$string['codelang_help'] = 'Le langage de programmation du code généré dans ce cours (ou cette catégorie, ou cette activité). Un algorithme qui a choisi son propre langage le garde, sauf si l\'option suivante est cochée. Un élève peut changer le langage dans le panneau du code s\'il n\'est pas verrouillé ; le choix est mémorisé dans ce cours.';
$string['codelang_inherit'] = 'Comme défini plus haut (catégorie ou site)';
$string['codelock'] = 'Les élèves ne peuvent pas changer le langage';
$string['filtername'] = 'Visionneuse d\'algorithmes (Exécuter / Pas à pas)';
$string['livebadge'] = 'En direct';
$string['livebroadcast'] = 'Diffuser en direct';
$string['livebroadcaststop'] = 'Arrêter la diffusion';
$string['liveended'] = 'La diffusion est terminée.';
$string['livefollow'] = 'Suivre l\'enseignant';
$string['livefollowers'] = 'environ {$a} suivent';
$string['livefollowing'] = 'Vous suivez {$a} : l\'éditeur montre le code et les pas de l\'enseignant.';
$string['liveoffer'] = '{$a} montre cet exemple en direct.';
$string['livereconnecting'] = 'Reconnexion…';
$string['livestop'] = 'Arrêter de suivre';
$string['livetakecopy'] = 'Prendre une copie';
$string['pluginname'] = 'Visionneuse d\'algorithmes (Exécuter / Pas à pas)';
$string['privacy:metadata'] = 'Le filtre Visionneuse d\'algorithmes conserve sur le serveur les copies d\'exercices modifiées par les élèves. Le navigateur garde quelques réglages d\'affichage et, dans les diagrammes modifiables, la copie de l\'algorithme de l\'élève dans son stockage local.';
$string['privacy:metadata:live'] = 'L\'algorithme de l\'enseignant pendant sa diffusion en direct (suivre l\'enseignant), supprimé à la fin de la diffusion ou deux heures plus tard.';
$string['privacy:metadata:live:contextid'] = 'La page contenant l\'exercice';
$string['privacy:metadata:live:program'] = 'L\'algorithme de l\'enseignant';
$string['privacy:metadata:live:timemodified'] = 'La dernière modification';
$string['privacy:metadata:live:userid'] = 'L\'enseignant';
$string['privacy:metadata:work'] = 'La dernière copie d\'un exercice modifiée par chaque élève, pour que l\'enseignant puisse voir le travail de la classe pendant qu\'il se fait et que l\'élève puisse continuer sur un autre appareil.';
$string['privacy:metadata:work:contextid'] = 'La page contenant l\'exercice.';
$string['privacy:metadata:work:program'] = 'L\'algorithme de l\'élève.';
$string['privacy:metadata:work:timemodified'] = 'Date d\'enregistrement de la copie.';
$string['privacy:metadata:work:userid'] = 'L\'élève.';
$string['privacy:path'] = 'Exercices d\'algorithmes';
$string['privacy:pathlive'] = 'Diffusions en direct';
$string['taskcleanupwork'] = 'Supprimer les anciennes copies des exercices Algorithm';
