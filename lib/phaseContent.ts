import { PhaseContent, PhaseType } from './types';

export const PHASES: Record<PhaseType, PhaseContent> = {
  MENSTRUAL: {
    name: 'Menstrual',
    dayRange: '1-5',
    mode: 'Quiet support',
    biology: {
      hormones: 'Estrogen and progesterone at lowest',
      effects: 'Prostaglandins cause cramping, inflammation, fatigue',
    },
    energy: 'Lowest - easily overstimulated',
    emotional: [
      'Energy bottomed out',
      'Craves solitude and quiet',
      'Processing capacity limited',
      'Easily overwhelmed',
    ],
    sexual: {
      libido: 'Minimal - comfort over arousal',
      arousalType: 'Rarely spontaneous, occasionally responsive by end',
      physical: 'Body hypersensitive - touch can be pleasant or overwhelming',
      preferences: 'Emotional intimacy over physical intensity',
      initiation: 'Only if she initiates - focus on comfort and connection',
      notes: 'Some experience reconnection spike Days 4-5 as pain subsides',
    },
    do: [
      'Take over dinner 3+ nights',
      'Handle all logistics without asking',
      'Prepare heating pad and pain relief proactively',
      'Cancel non-essential plans',
      'Keep environment quiet: dim lights, low noise',
      'Offer physical comfort only if she initiates touch',
      'Bring favorite comfort food unannounced',
    ],
    dont: [
      "Ask 'what's wrong?' or need explanations",
      'Start new projects or big decisions',
      'Take silence or shortness personally',
      'Expect sexual enthusiasm or initiation',
      'Add tasks to her plate',
      'Use this time for difficult conversations',
      'Be loud, chaotic, or demanding',
    ],
    timing: {
      goodFor: 'Quiet support, rest, comfort',
      badFor: 'Big decisions, new projects, serious conversations, demands',
    },
  },

  EARLY_FOLLICULAR: {
    name: 'Early Follicular',
    dayRange: '6-9',
    mode: 'Playful encouragement',
    biology: {
      hormones: 'Estrogen rising fast, progesterone still low',
      effects: 'Dopamine and serotonin increasing, inflammation clearing',
    },
    energy: 'Rising - mental clarity returning',
    emotional: [
      'Optimism rebuilding',
      'Playfulness emerging',
      'Social drive increasing',
      'Creative and novelty-seeking',
      'Feels like herself again',
    ],
    sexual: {
      libido: 'Returning, fantasy life waking up',
      arousalType: 'Responsive (gets into it once started)',
      physical: 'Sensitivity returning, responses quickening',
      preferences: 'Playful over serious, light teasing, humor, intellectual spark',
      initiation: "Playful touch and flirting, she'll be responsive",
      notes: 'Open to experimentation and trying new things',
    },
    do: [
      'Mirror her returning spark',
      'Suggest outings, projects, or flirty banter',
      'Compliment her (lands deeply now)',
      'Initiate playful touch and teasing',
      'Be responsive to her energy increase',
      'Plan something spontaneous or novel',
      'Match her pace without overwhelming',
    ],
    dont: [
      'Stay in heavy caretaker mode',
      'Be dull or routine',
      'Miss the window to reconnect',
      'Keep treating her as fragile',
      'Ignore her increased initiative',
    ],
    timing: {
      goodFor: 'Fun activities, reconnection, playfulness, light planning',
      badFor: 'Heavy topics, staying in caretaker mode',
    },
  },

  LATE_FOLLICULAR: {
    name: 'Late Follicular',
    dayRange: '10-13',
    mode: 'Confident collaboration',
    biology: {
      hormones: 'Estrogen peaks, testosterone surge, LH climbing',
      effects: 'High stress resilience, peak verbal fluency, optimal coordination',
    },
    energy: 'High - peak physical and mental performance',
    emotional: [
      'Fast processing, expressive',
      'High verbal fluency and empathy',
      'Feels in control, ambitious, magnetic',
      'Confidence at cycle peak',
      'Most extroverted phase',
    ],
    sexual: {
      libido: 'Peak libido window approaching',
      arousalType: 'Spontaneous (thinks about it, initiates)',
      physical: 'High lubrication, blood flow optimal, orgasms easier, sensation heightened',
      preferences: 'Confidence, humor, novelty, mild dominance or playful assertiveness',
      initiation: "Initiate with confidence - she's highly receptive",
      notes: 'Most comfortable in her body, open to adventure',
    },
    do: [
      'Engage fully: date nights, flirt openly',
      'Match her pace and confidence',
      'Initiate physical intimacy with confidence',
      'Compliment her attractiveness specifically',
      'Bring playful sexual energy',
      'Plan activities that showcase her at her best',
      'Great week for shared goals or ambitious projects',
    ],
    dont: [
      'Be dull, routine, or complacent',
      'Nitpick or criticize (deflates spark instantly)',
      'Mistake her confidence for not needing attention',
      'Phone it in sexually',
      'Take her energy for granted',
    ],
    timing: {
      goodFor: 'Dates, important conversations, physical intimacy, shared planning',
      badFor: 'Being passive, low-effort anything',
    },
  },

  OVULATORY: {
    name: 'Ovulatory',
    dayRange: '~14',
    mode: 'Romantic pursuit',
    biology: {
      hormones: 'LH surge triggers ovulation, estrogen still high, progesterone rising',
      effects: 'Peak fertility window, body temperature rises slightly',
    },
    energy: 'Peak - maximum social and empathetic capacity',
    emotional: [
      'Peak sociability and empathy',
      'Quick to read social cues',
      'Feels powerful, expressive, generous',
      'Strong desire for validation and connection',
      'May feel briefly restless or seeking',
    ],
    sexual: {
      libido: 'Highest of entire cycle',
      arousalType: 'Both spontaneous and responsive (peak window)',
      physical: 'Maximum sensitivity, fastest responses, easiest orgasms',
      preferences: 'Variety, intensity, eye contact, deep affection',
      initiation: 'Bring your A-game - effort matters now',
      notes: 'Most confident in sexual expression, open to adventure',
    },
    do: [
      'Bring romance and intention',
      'Mirror passion but respect autonomy',
      'Reinforce attraction verbally',
      'Bring your best effort sexually',
      'Make her feel chosen and desired',
      'Plan something memorable',
    ],
    dont: [
      'Be complacent or lazy',
      'Use transactional language',
      'Ignore this window (relationship maintenance time)',
      'Phone in the romance',
      'Take her desire for granted',
    ],
    timing: {
      goodFor: 'Romance, passionate intimacy, making her feel desired',
      badFor: 'Complacency, low-effort, being distracted',
    },
    fertility: 'Peak fertility window if relevant',
  },

  EARLY_LUTEAL: {
    name: 'Early Luteal',
    dayRange: '15-20',
    mode: 'Reliable anchor',
    biology: {
      hormones: 'Progesterone dominant, estrogen moderate and steady',
      effects: 'Body temperature sustained, metabolism increases, nervous system calmer',
    },
    energy: 'Steady - grounded and productive',
    emotional: [
      'Grounded, nesting instinct active',
      'Detail-oriented, organized, productive',
      'Prefers predictable environments',
      'May seek affirmation of loyalty and security',
      'Less novelty-seeking, more stability-seeking',
    ],
    sexual: {
      libido: 'Steady but less spontaneous',
      arousalType: 'Responsive (needs warmup, context, safety)',
      physical: 'Slower physical response, needs more foreplay',
      preferences: 'Emotional connection established first, slower pace, reassurance through touch',
      initiation: 'Build emotional intimacy before physical',
      notes: 'Connection more important than performance',
    },
    do: [
      'Provide consistency and follow through',
      'Praise her dependability and contributions',
      'Ideal time for teamwork and domestic rhythm',
      'Be present and attentive (quality time matters)',
      'Create cozy, stable environment',
      'Initiate sex with emotional buildup first',
    ],
    dont: [
      'Make last-minute plan changes',
      'Be unreliable or flaky',
      'Rush physical intimacy without connection',
      'Criticize her nesting or organizing',
      'Create chaos or unpredictability',
    ],
    timing: {
      goodFor: 'Teamwork, domestic projects, quality time, emotional intimacy',
      badFor: 'Last-minute changes, unreliability, rushing intimacy',
    },
  },

  MID_LUTEAL: {
    name: 'Mid Luteal',
    dayRange: '21-24',
    mode: 'Gentle stabilization',
    biology: {
      hormones: 'Progesterone and estrogen beginning to taper',
      effects: 'Serotonin decreasing (mood buffer weakening), fluid retention begins',
    },
    energy: 'Declining gradually - tire earlier',
    emotional: [
      'More inward, reflective',
      'Critical thinking up, optimism down',
      'Sensitive to inefficiency, clutter, chaos',
      'Craves order, simplicity, calm',
      'Tolerance for frustration dropping',
    ],
    sexual: {
      libido: 'Fluctuates - may want closeness without arousal',
      arousalType: 'Highly responsive (needs significant warmup) or absent',
      physical: 'Slower body responses, may feel slightly off',
      preferences: 'Comfort sex or cuddling over intense sex, emotional reassurance',
      initiation: "Read her signals carefully, don't push",
      notes: 'May want physical comfort without sexual component',
    },
    do: [
      'Maintain calm, predictable presence',
      'Provide small kindnesses without commentary',
      'Keep environment simple and organized',
      'Be reliably present but not demanding',
      'Offer comfort touch (back rubs, holding)',
      'Handle chaos before it reaches her',
    ],
    dont: [
      'Interpret quietness as rejection',
      'Tease or joke at her expense',
      'Surprise her with demands or changes',
      'Create messes or disorganization',
      'Push for sex without reading signals',
      "Ask 'what's wrong?' repeatedly",
    ],
    timing: {
      goodFor: 'Calm presence, small acts of service, simplicity',
      badFor: 'Surprises, demands, creating chaos',
    },
  },

  LATE_LUTEAL: {
    name: 'Late Luteal / PMS',
    dayRange: '25-28',
    mode: 'Safe harbor',
    biology: {
      hormones: 'Progesterone and estrogen crashing hard',
      effects: 'Dopamine and serotonin bottoming out, cortisol reactivity high, sleep fragmentation',
    },
    energy: 'Lowest - fatigue despite rest',
    emotional: [
      'Mood volatility, self-doubt, irritability, anxiety',
      'Everything feels 3x worse than it is',
      'Heightened need for control',
      'Feels misunderstood easily',
      'Low frustration tolerance',
      'May be tearful or angry with little provocation',
    ],
    sexual: {
      libido: 'Unpredictable - may crave grounding sex OR want none',
      arousalType: 'Variable - may want closeness without any sexual component',
      physical: 'Body often tender, bloated, dry - touch thresholds narrow',
      preferences: 'Emotional safety prerequisite for any intimacy',
      initiation: "Don't push - let her lead completely",
      notes: 'Rejection is not personal. What felt good last week might irritate now.',
    },
    do: [
      'Maintain calm, steady tone (be her anchor)',
      'Acts of service: snacks, warmth, handling tasks',
      'Provide affection without agenda',
      'Give space if requested, stay near if not',
      'Use gentle humor (not at her expense)',
      'Absorb irritability without reacting',
      "Validate feelings: 'That sounds really hard'",
    ],
    dont: [
      "Logic-battle her feelings ('you're overreacting')",
      "Say 'is it your period?' or 'calm down'",
      'Take irritability personally',
      'Start serious conversations or arguments',
      'Criticize or make demands',
      'Push for sex',
      "Ask what's wrong repeatedly",
      'Try to fix with solutions',
    ],
    timing: {
      goodFor: 'Acts of service, quiet support, being present',
      badFor: 'Arguments, decisions, demands, pressure, criticism',
    },
    warning: '⚠️ HIGHEST CONFLICT RISK OF MONTH - Do not start arguments',
  },
};

export function getPhaseGuidance(
  phase: PhaseType,
  pmsIntensity: 'mild' | 'moderate' | 'severe'
): PhaseContent {
  const baseGuidance = PHASES[phase];

  // Adjust for PMS settings
  if (pmsIntensity === 'severe' && ['MID_LUTEAL', 'LATE_LUTEAL'].includes(phase)) {
    return {
      ...baseGuidance,
      warning: '⚠️ EXTENDED PMS WINDOW - Extra care needed',
    };
  }

  if (pmsIntensity === 'mild' && phase === 'LATE_LUTEAL') {
    return {
      ...baseGuidance,
      warning: undefined,
      mode: 'Light support',
    };
  }

  return baseGuidance;
}
