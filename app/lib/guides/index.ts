// app/lib/guides/index.ts
// One guide per file. Add the import and the array entry here; routes,
// sitemap, schema and category pages pick it up automatically.

import type { Post } from '../posts'
import { post as vatCcl } from './vat-and-climate-change-levy-on-business-energy'
import { post as deemed } from './deemed-rates-business-energy'
import { post as standing } from './business-electricity-standing-charges'
import { post as moving } from './moving-business-premises-energy'
import { post as mpan } from './what-is-an-mpan-number'
import { post as pstn } from './pstn-switch-off-business'
import { post as dutyOfCare } from './business-waste-duty-of-care'
import { post as employersLiability } from './employers-liability-insurance-requirements'
import { post as businessInsuranceCost } from './business-insurance-cost'
import { post as elCost } from './employers-liability-insurance-cost'
import { post as piCost } from './professional-indemnity-insurance-cost'
import { post as vetPractice } from './veterinary-practice-insurance-cost'
import { post as cheapBroadband } from './cheap-business-broadband'
import { post as compareEnergyQuotes } from './compare-business-energy-quotes'
import { post as halfHourly } from './half-hourly-electricity-meters'
import { post as rollover } from './business-energy-contract-rollover'

export const NEW_POSTS: Post[] = [
  pstn,
  vatCcl,
  deemed,
  standing,
  moving,
  mpan,
  dutyOfCare,
  employersLiability,
  businessInsuranceCost,
  elCost,
  piCost,
  vetPractice,
  cheapBroadband,
  compareEnergyQuotes,
  halfHourly,
  rollover,
]
