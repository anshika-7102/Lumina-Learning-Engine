interface MentorResponses {
  [key: number]: string;
}

export const BRUTAL_RESPONSES: MentorResponses = {
  0: "You've done literally nothing. Do you expect to absorb knowledge by osmosis? Start clicking.",
  30: "Barely a dent. Stop typing to me and write some code.",
  80: "Don't get comfortable, you're not done yet. Keep moving.",
  99: "Almost there. Don't choke at the finish line.",
  100: "Finally. 100%. Don't expect a medal. Now go build something real."
};

export const NORMAL_RESPONSES: MentorResponses = {
  0: "Welcome! The hardest part is starting. Take it one step at a time.",
  50: "Great start! Keep that momentum going!",
  99: "Amazing progress! You're almost there, stay focused!",
  100: "Incredible job! You've mastered this path. I'm proud of you!"
};

export const getMentorResponse = (progress: number, mode: 'Normal' | 'Brutal', _userMsg: string) => {
  if (mode === 'Brutal') {
    if (progress === 0) return BRUTAL_RESPONSES[0];
    if (progress < 30) return `You're at ${Math.round(progress)}%. ${BRUTAL_RESPONSES[30]}`;
    if (progress < 80) return `Oh, look at you at ${Math.round(progress)}%. ${BRUTAL_RESPONSES[80]}`;
    if (progress < 100) return `${Math.round(progress)}%. ${BRUTAL_RESPONSES[99]}`;
    return BRUTAL_RESPONSES[100];
  } else {
    if (progress === 0) return NORMAL_RESPONSES[0];
    if (progress < 50) return `You're at ${Math.round(progress)}%. ${NORMAL_RESPONSES[50]}`;
    if (progress < 100) return `${Math.round(progress)}% complete. ${NORMAL_RESPONSES[99]}`;
    return NORMAL_RESPONSES[100];
  }
};

