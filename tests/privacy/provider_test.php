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

namespace filter_algorithm\privacy;

use core_privacy\local\metadata\collection;
use core_privacy\local\request\approved_contextlist;
use core_privacy\local\request\approved_userlist;
use core_privacy\local\request\userlist;
use core_privacy\local\request\writer;

/**
 * Tests of the privacy provider of filter_algorithm.
 *
 * @package    filter_algorithm
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \filter_algorithm\privacy\provider
 */
final class provider_test extends \core_privacy\tests\provider_testcase {
    /**
     * Insert sample rows in both filter_algorithm_work and filter_algorithm_live.
     *
     * @param int $contextid
     * @param int $userid
     * @param string $workkey
     */
    private function seed_user_data(int $contextid, int $userid, string $workkey = 'ex1'): void {
        global $DB;
        $now = time();
        $DB->insert_record('filter_algorithm_work', (object) [
            'contextid' => $contextid,
            'workkey' => $workkey,
            'userid' => $userid,
            'program' => '{"functions":[]}',
            'timemodified' => $now,
        ]);
        $DB->insert_record('filter_algorithm_live', (object) [
            'contextid' => $contextid,
            'workkey' => $workkey,
            'userid' => $userid,
            'program' => '{"functions":[]}',
            'position' => '',
            'timemodified' => $now,
        ]);
    }

    /**
     * The metadata lists both database tables.
     */
    public function test_get_metadata(): void {
        $collection = provider::get_metadata(new collection('filter_algorithm'));
        $names = array_map(fn($item) => $item->get_name(), $collection->get_collection());
        $this->assertEqualsCanonicalizing(['filter_algorithm_work', 'filter_algorithm_live'], $names);
    }

    /**
     * Contexts, users and data export cover both work copies and live broadcasts.
     */
    public function test_contexts_users_and_export(): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course();
        $context = \context_course::instance($course->id);
        $user = $this->getDataGenerator()->create_user();
        $this->seed_user_data($context->id, $user->id);

        $contextlist = provider::get_contexts_for_userid($user->id);
        $this->assertEquals([$context->id], $contextlist->get_contextids());

        $userlist = new userlist($context, 'filter_algorithm');
        provider::get_users_in_context($userlist);
        $this->assertEquals([$user->id], $userlist->get_userids());

        $approved = new approved_contextlist($user, 'filter_algorithm', [$context->id]);
        provider::export_user_data($approved);
        $w = writer::with_context($context);
        $this->assertTrue($w->has_any_data());
        $this->assertNotEmpty($w->get_data([get_string('privacy:path', 'filter_algorithm')]));
        $this->assertNotEmpty($w->get_data([get_string('privacy:pathlive', 'filter_algorithm')]));
    }

    /**
     * Deleting for one user leaves another user's records untouched.
     */
    public function test_delete_data_for_user(): void {
        global $DB;
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course();
        $context = \context_course::instance($course->id);
        $u1 = $this->getDataGenerator()->create_user();
        $u2 = $this->getDataGenerator()->create_user();
        $this->seed_user_data($context->id, $u1->id, 'ex1');
        $this->seed_user_data($context->id, $u2->id, 'ex2');

        provider::delete_data_for_user(new approved_contextlist($u1, 'filter_algorithm', [$context->id]));
        $this->assertSame(0, $DB->count_records('filter_algorithm_work', ['userid' => $u1->id]));
        $this->assertSame(0, $DB->count_records('filter_algorithm_live', ['userid' => $u1->id]));
        $this->assertSame(1, $DB->count_records('filter_algorithm_work', ['userid' => $u2->id]));
        $this->assertSame(1, $DB->count_records('filter_algorithm_live', ['userid' => $u2->id]));
    }

    /**
     * Deleting for selected users and for all users in a context removes the expected rows.
     */
    public function test_delete_for_users_and_context(): void {
        global $DB;
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course();
        $context = \context_course::instance($course->id);
        $u1 = $this->getDataGenerator()->create_user();
        $u2 = $this->getDataGenerator()->create_user();
        $this->seed_user_data($context->id, $u1->id, 'ex1');
        $this->seed_user_data($context->id, $u2->id, 'ex2');

        provider::delete_data_for_users(new approved_userlist($context, 'filter_algorithm', [$u1->id]));
        $this->assertSame(0, $DB->count_records('filter_algorithm_work', ['userid' => $u1->id]));
        $this->assertSame(1, $DB->count_records('filter_algorithm_work', ['userid' => $u2->id]));

        provider::delete_data_for_all_users_in_context($context);
        $this->assertSame(0, $DB->count_records('filter_algorithm_work', ['contextid' => $context->id]));
        $this->assertSame(0, $DB->count_records('filter_algorithm_live', ['contextid' => $context->id]));
    }
}
