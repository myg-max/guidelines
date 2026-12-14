/* Clinical corrections to existing rationale slots only. Load after 15-why.js. */
(function(w){
'use strict';
var fixes={
  "q1f2iolj": {"2":"Reassurance without checking immunity can miss the need for oral antiviral prophylaxis after significant exposure.","3":"Check immunity first if uncertain. For susceptible pregnant women, oral aciclovir or valaciclovir is first-choice prophylaxis at any gestation, on days 7 to 14 after first exposure, not immediately."},
  "q1nwh804": {"3":"Atenolol is not the default or only option. NICE NG133 lists atenolol or labetalol as selected add-ons or substitutes when nifedipine plus enalapril is ineffective or not tolerated. Atenolol can be used with caution while breastfeeding; SPS prefers other suitable beta-blockers."},
  "q9cbjpv": {"1":"Correct: A late deceleration starts in the middle or near the end of a contraction, reaches its nadir more than 20 seconds after the contraction peak, and ends after the contraction."},
  "q36zc6x": {"3":"Atenolol is not the default or only option. NICE NG133 lists atenolol or labetalol as selected add-ons or substitutes when nifedipine plus enalapril is ineffective or not tolerated. Atenolol can be used with caution while breastfeeding; SPS prefers other suitable beta-blockers."},
  "qtdmdqr": {"0":"An NNT of 5 implies an absolute risk reduction of 20 percentage points. Here it is 10 percentage points.","3":"An NNT of 33 implies an absolute risk reduction of about 3 percentage points. The relative risk reduction of about 33% is not the absolute reduction; its reciprocal is about 3, not 33."},
  "q1t4e4oa": {"1":"GTG17 recommends low-dose aspirin and heparin together for diagnosed APS, from a positive pregnancy test until at least 34 weeks, after discussing benefits and risks. Neither should be given for unexplained recurrent miscarriage."},
  "q1ynsrwq": {"1":"There are 300 minus 100 = 200 more people with the condition. At 80% sensitivity this gives 160 additional true positives, not 120."},
  "q11utgpz": {"0":"The first ward rate is 3/150 = 20 per 1,000 bed-days. The combined rate is also 20 per 1,000.","1":"10 per 1,000 would require 10 incidents in 1,000 bed-days; there were 20.","2":"17 is ward two’s incident count, not a rate. Divide by bed-days before scaling."}
};
var bank=w.P1_WHY;if(!bank)return;
Object.keys(fixes).forEach(function(id){var slots=bank[id],corrections=fixes[id];if(Array.isArray(slots))Object.keys(corrections).forEach(function(i){slots[i]=corrections[i];});});
})(window);
