# TPA 1: Insurance Basics for the Desk

Before you send a single paper, you need to know two things: what kind of claim this is, and whether this hospital can process it at all. Everything in the rest of the TPA track builds on these basics.

**By the end of this module** you will be able to tell cashless from reimbursement and a network hospital from a non-network one, say what a policy usually pays for, and know what happens when a patient switches from cashless to reimbursement.

### Key words

| Word | What it means |
| --- | --- |
| Insurer | The insurance company. It issues the policy and pays the approved amount |
| Insured | The person the policy covers. When a covered person is admitted, the patient is the insured |
| Proposer (policyholder) | The person in whose name the policy is taken. Can be the insured or another family member |
| TPA | Third Party Administrator. Receives the hospital's requests and documents and processes them for the insurer. Some insurers do this themselves, without a TPA |
| Pre-auth (pre-authorisation) | The hospital's request, sent before or at admission, asking the insurer to agree in advance to pay for the treatment. It goes with the Preauth Form (Part A), the patient's documents and the doctor's notes |
| Approval | The insurer's reply: "we will pay up to this amount". It can be the Initial Approval, an enhancement approval or the Final Approval |
| Query | Instead of approving, the insurer asks for more papers or details |
| Denial | The insurer refuses the cashless request |

<div class="chain">
<div class="node"><b>Patient</b><span>The insured</span></div>
<div class="node"><b>Hospital desk</b><span>Sends the pre-auth</span></div>
<div class="node"><b>TPA</b><span>Processes it</span></div>
<div class="node end"><b>Insurer</b><span>Approves and pays</span></div>
</div>
<div class="chain-legend"><span class="up">Pre-auth and documents travel this way &rarr;</span><span class="down">&larr; Approval, query or denial comes back</span></div>

```check
? Who pays the approved amount to the hospital?
- The TPA
- The insured
+ The insurer
- The hospital desk
= The insurer is the insurance company. The TPA only processes the request for it.
! The TPA is the middle office. Who stands behind it?
```

### What a health policy is

| Term | What it means |
| --- | --- |
| Policy | The agreement between the insurance company and the policyholder |
| Sum insured | The most the policy will pay in a policy year |
| Policy period | The dates the policy is valid. You check this on the insurance card |
| Insured members | The people the policy covers. One family policy can cover several members under one sum insured |

> [!compare] Think of a family policy as a shared family wallet for hospital bills, filled once a year. If one member uses most of it, less is left for the others until it is filled again next year.

```check
? The policy period printed on the insurance card ended last month. Can this patient be treated on that policy?
- Yes, policies keep running after the end date
+ No, the policy must be valid
- Yes, if the patient pays the premium at the desk
= You check policy validity on the insurance card before anything else. An expired policy cannot be used.
! Look at what the policy period means.
```

### Cashless and reimbursement

There are two ways an insurance claim can work.

<div class="split2">
<div class="keep"><h4>Cashless</h4>
<div class="flow">
<div class="step"><b>Hospital desk sends the Preauth</b><span>At admission</span></div>
<div class="step key"><b>Insurer approves an amount</b><span>Initial, enhancement, then Final Approval</span></div>
<div class="step end"><b>Insurer pays the hospital</b><span>For the approved amount</span></div>
</div></div>
<div class="give"><h4>Reimbursement</h4>
<div class="flow">
<div class="step"><b>Patient pays the hospital in full</b><span>At discharge</span></div>
<div class="step key"><b>Patient makes the claim</b><span>After discharge, with the insurer</span></div>
<div class="step end"><b>Insurer pays the patient back</b><span>For what the policy covers</span></div>
</div></div>
</div>

| | Cashless | Reimbursement |
| --- | --- | --- |
| Who pays the hospital | The insurance company, for the approved amount | The patient, in full |
| When the claim happens | Before and during the stay, and at discharge | After discharge |
| Who drives the claim | The hospital desk | The patient |
| Where it works | Network hospitals only | Any hospital |

> [!myth] Reimbursement does not mean the hospital is paid later. The patient pays the hospital in full, and the insurer pays the patient back.

```check
? A patient pays the whole bill and claims the money back from the insurer after discharge. Which type is this?
- Cashless
+ Reimbursement
- Enhancement
= In reimbursement the patient pays first and is paid back by the insurer.
```

### Network and non-network hospitals

- A **network hospital** (also called an empanelled hospital) has an agreement with the insurer or TPA. Cashless is possible here.
- A **non-network hospital** has no such agreement. There is no cashless. The patient pays and can only claim reimbursement.

So the first question for any insured patient is: is our hospital in the network for this patient's insurer or TPA? If not, cashless is not an option.

```check
? Which word from the NABH track means the agreement that puts a hospital in an insurer's network?
- Accreditation
+ Empanelment
- Pre-authorisation
- Calibration
= An empanelled or network hospital has an agreement with the insurer or TPA for cashless treatment.
! You met this word in NABH Module 13.
```

```check
? A patient's insurer has no agreement with our hospital. What can the patient do?
- Use cashless anyway
+ Pay the bill and claim reimbursement
- Nothing, the policy cannot be used at all
= At a non-network hospital there is no cashless. The patient pays and claims reimbursement.
```

### What a policy usually covers, and what it usually does not

Every policy is different. This is only the usual picture, so you know what to expect at the desk.

<div class="cover3">
<div class="yes"><h4>Usually covered</h4><ul>
<li>Treatment as an admitted patient</li>
<li>Day care procedures that do not need a 24-hour stay</li>
<li>Some expenses for a set number of days before and after the admission</li>
<li>Ambulance, up to a limit</li>
<li>Room rent, often up to a daily limit</li>
</ul></div>
<div class="maybe"><h4>Depends on the policy</h4><ul>
<li>Maternity and delivery, often only after a waiting period</li>
<li>Illnesses the patient already had before the policy began, often after a waiting period</li>
<li>Some illnesses that are covered only after the policy has run for a while</li>
</ul></div>
<div class="no"><h4>Usually not covered</h4><ul>
<li>OPD visits and tests without admission</li>
<li>Dental treatment, except after an accident</li>
<li>Cosmetic treatment</li>
<li>Medicines for home after discharge</li>
</ul></div>
</div>

> [!myth] Insurance does not pay for everything. It pays for what the policy covers, up to its limits.

**Our job is to process the claim, not to sell or explain the policy.** When it is not clear whether something is covered, the insurer or TPA decides.

```check
? A patient comes for a routine OPD visit and some tests, with no admission. What is usual?
- Cashless covers it
+ It is usually not covered by the policy
- It is always covered
= OPD visits and tests without admission are usually not covered.
```

### Switching from cashless to reimbursement

A patient can decide partway through the stay to stop cashless and pay the bill themselves.

<div class="flow">
<div class="step"><b>Patient decides to stop cashless</b><span>Even after the Initial Approval has come</span></div>
<div class="step key"><b>The desk informs the TPA</b><span>So the cashless approval is not used</span></div>
<div class="step key"><b>Patient pays the full bill</b><span>To the hospital</span></div>
<div class="step end"><b>The desk gives copies of the bills</b><span>The patient claims reimbursement from the insurer later</span></div>
</div>

**If cashless is denied:** the patient pays the full bill and applies for reimbursement later.

> [!myth] In a cashless case the patient never gets the final bill. When the patient switches to reimbursement, they pay in full and the desk gives them copies of the bills.

> [!loss] If the TPA is not told that the patient has switched, the cashless approval stays open for a case that is now being paid by the patient.

```check
? After the Initial Approval, a patient says they will pay the bill themselves and claim reimbursement. What does the desk do first?
- Nothing, it does not matter
+ Inform the TPA
- Send an enhancement request
- Refuse, because cashless has already started
= The desk informs the TPA. The patient then pays in full and gets copies of the bills.
```

### Where this fits in your work

<div class="flow">
<div class="step"><b>Is the hospital in the network?</b><span>If not, it is reimbursement only</span></div>
<div class="step"><b>Preauth at admission</b><span>TPA 3</span></div>
<div class="step"><b>Enhancement during the stay</b><span>TPA 4</span></div>
<div class="step"><b>Final Approval at discharge or referral</b><span>TPA 4</span></div>
<div class="step end"><b>Talking to the patient throughout</b><span>TPA 5</span></div>
</div>

> [!win] Tell cashless from reimbursement, a network hospital from a non-network one, say what a policy usually covers, and handle a patient who switches to reimbursement.

```check
? Cashless is possible only at which kind of hospital?
+ A network (empanelled) hospital
- Any hospital
- A non-network hospital
= Cashless needs an agreement between the hospital and the insurer or TPA.
```
