import { test } from 'node:test';
import assert from 'node:assert/strict';
import { competitionRules, timelineGroups } from './iwcup';
test('entry ages are 10–25', () => { assert.equal(competitionRules.minAge, 10); assert.equal(competitionRules.maxAge, 25); });
test('teams have at most five entrants', () => { assert.equal(competitionRules.maxTeamSize, 5); });
test('proposal closes at 23:59 UK time on 28 February 2027', () => { assert.equal(competitionRules.proposalDeadline, '2027-02-28T23:59:00Z'); assert.equal(timelineGroups[0].rows[0].events[0].date, '28 February 2027'); });
test('Grand Final is on 24 August 2027', () => { assert.equal(competitionRules.grandFinal, '2027-08-24'); assert.equal(timelineGroups[3].rows[0].events[0].date, 'Tuesday 24 August 2027'); });
test('grand prize is £5,000', () => { assert.equal(competitionRules.grandPrize, 5000); });
