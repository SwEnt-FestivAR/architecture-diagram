// FestivAR architecture diagram — data only.
// Edit this file to change what is drawn and what is connected to what.
//
// Coordinates are in diagram units (the canvas is ~2100 x 700).
// Nodes:  { id, label, x, y, w, h, kind, sub, size }
//   x, y      = centre of the box
//   kind      = "box" (rounded, default) | "plain" (text only) | "dashed" (dashed box)
//   sub       = optional small caption in a dashed inner box (implementation class)
//   size      = font size (default depends on kind)
// Groups: { label, x1, y1, x2, y2 } — dashed frames with a small title above.
// Edges:  { from, to, via, arrow, dashed }
//   from / to = node id, optionally with a side: "loginVM@bottom" (top|bottom|left|right)
//               or a raw point [x, y]
//   via       = optional list of [x, y] bend points
//   arrow     = "end" (default) | "start" | "both" | "none"

const S = { w: 34, h: 28 }; // screen / viewmodel box size

function pair(prefix, x, screen, vm, opts = {}) {
  const w = opts.w || S.w;
  return [
    { id: prefix + "Screen", label: screen, x, y: opts.sy || 113, w, h: S.h },
    { id: prefix + "VM", label: vm, x, y: opts.vy || 180, w, h: S.h },
  ];
}

window.DIAGRAM = {
  width: 2100,
  height: 700,

  layers: [
    { label: "UI Layer", x: 70, y: 105 },
    { label: "Domain Layer/\nViewModel Layer", x: 60, y: 168 },
    { label: "Data Layer", x: 62, y: 268 },
    { label: "Third Parties\n(API, ect.)", x: 70, y: 628 },
  ],
  separators: [138, 228, 601],

  groups: [
    { label: "Authentication", x1: 331, y1: 92, x2: 477, y2: 197 },
    { label: "Profile", x1: 491, y1: 92, x2: 541, y2: 199 },
    { label: "Events", x1: 576, y1: 90, x2: 779, y2: 197 },
    { label: "Tasks", x1: 828, y1: 92, x2: 1041, y2: 197 },
    { label: "Announcements", x1: 1217, y1: 95, x2: 1382, y2: 203 },
    { label: "Chats", x1: 1398, y1: 95, x2: 1660, y2: 203 },
    { label: "AR", x1: 1668, y1: 52, x2: 1841, y2: 207 },
    { label: "", x1: 1758, y1: 60, x2: 1813, y2: 131 },
    { label: "Map", x1: 1926, y1: 40, x2: 2085, y2: 186 },
    { label: "", x1: 1956, y1: 84, x2: 2054, y2: 117 },
  ],

  nodes: [
    // Authentication
    ...pair("login", 352, "Login\nScreen", "Login\nViewModel"),
    ...pair("signup", 393, "Sign up\nScreen", "Sign up\nViewModel"),
    ...pair("forgot", 444, "ForgotPassword\nScreen", "ForgotPassword\nViewModel", { w: 50 }),
    // Profile
    ...pair("profile", 516, "Profile\nScreen", "Profile\nScreen\nViewModel", { sy: 110 }),
    // Events
    ...pair("createEvent", 598, "Create\nEvent\nScreen", "Create\nEvent\nViewModel"),
    ...pair("eventsOverview", 640, "Events\nOverview\nScreen", "Events\nOverview\nViewModel"),
    ...pair("eventDetails", 680, "Event\nDetails\nScreen", "Event\nDetails\nViewModel"),
    ...pair("editEvent", 720, "Edit\nEvent\nScreen", "Edit\nEvent\nViewModel"),
    ...pair("joinEvent", 760, "Join\nEvent\nScreen", "Join\nEvent\nViewModel"),
    // Tasks
    ...pair("createTask", 852, "Create\nTask\nScreen", "Create\nTask\nViewModel"),
    ...pair("tasksOverview", 893, "Tasks\nOverview\nScreen", "Tasks\nOverview\nViewModel"),
    ...pair("taskDetails", 934, "Task\nDetails\nScreen", "Task\nDetails\nViewModel"),
    ...pair("editTask", 976, "Edit\nTask\nScreen", "Edit\nTask\nViewModel"),
    ...pair("myTasks", 1017, "My\nTasks\nScreen", "My\nTasks\nViewModel"),
    // Voice notes
    { id: "voiceUI", label: "VoiceNote UI", sub: "VoiceNoteButton · VoiceNoteRow\nPlaybackBar · VoiceNoteSheet", x: 1150, y: 113, w: 72, h: 24 },
    { id: "voiceRoot", label: "VoiceNoteRoot", x: 1077, y: 171, w: 42, h: 14 },
    { id: "voiceController", label: "VoiceNoteController", x: 1150, y: 171, w: 54, h: 14 },
    { id: "voiceService", label: "VoiceNoteService", x: 1165, y: 204, w: 54, h: 14 },
    // Announcements
    ...pair("announcementFeed", 1244, "Announcement\nFeed\nScreen", "Announcement\nFeed\nViewModel", { w: 44, vy: 182 }),
    ...pair("announcementDetails", 1296, "Announcement\nDetails\nScreen", "Announcement\nDetails\nViewModel", { w: 44, vy: 182 }),
    ...pair("createAnnouncement", 1350, "Create\nAnnouncement\nScreen", "Create\nAnnouncement\nViewModel", { w: 44, vy: 182 }),
    // Chats
    ...pair("chatsOverview", 1425, "Chats\nOverview\nScreen", "Chats\nOverview\nViewModel", { w: 40, vy: 182 }),
    ...pair("chat", 1478, "Chat\nScreen", "Chat\nViewModel", { w: 40, vy: 182 }),
    ...pair("createChat", 1531, "Create\nChat\nScreen", "Create\nChat\nViewModel", { w: 40, vy: 182 }),
    ...pair("chatDetails", 1584, "Chat\nDetails\nScreen", "Chat\nDetails\nViewModel", { w: 40, vy: 182 }),
    ...pair("myChats", 1636, "My Chats\nScreen", "My Chats\nViewModel", { w: 40, vy: 182 }),
    // AR
    { id: "arEntryScreen", label: "ArEntry\nScreen", x: 1712, y: 113, w: 34, h: 26 },
    { id: "arEntryVM", label: "ArEntry\nViewModel", x: 1712, y: 177, w: 34, h: 26 },
    { id: "arCanvas", label: "ArCanvas", x: 1786, y: 80, w: 38, h: 22 },
    { id: "arScreen", label: "ArScreen", x: 1786, y: 115, w: 38, h: 22 },
    { id: "arVM", label: "ArViewModel", x: 1790, y: 177, w: 38, h: 26 },
    { id: "arSupport", label: "ArSupport", x: 1799, y: 334, w: 42, h: 28 },
    // Map
    { id: "mapCard", label: "MapCard", x: 1985, y: 100, w: 46, h: 24 },

    // Data layer
    { id: "dataRepo", label: "DataRepository", x: 1015, y: 334.5, w: 1339, h: 103, size: 30, labelDy: -26 },
    { id: "dataRepoFirebase", label: "DataRepositoryFirebase", kind: "dashed", x: 1015, y: 356, w: 226, h: 39, size: 12 },

    { id: "authRepo", label: "Authentication\nRepository", sub: "AuthRepositoryFirebase", x: 381, y: 537, w: 74, h: 50 },
    { id: "eventsRepo", label: "Events\nRepository", sub: "EventsRepositoryFirestore", x: 517, y: 535, w: 72, h: 48 },
    { id: "userRepo", label: "User\nRepository", sub: "UserRepositoryFirestore", x: 612, y: 536, w: 70, h: 46 },
    { id: "taskRepo", label: "Task\nRepository", sub: "TaskRepositoryFirestore", x: 711, y: 537, w: 70, h: 46 },
    { id: "chatRepo", label: "Chat\nRepository", sub: "ChatRepositoryFirebase", x: 824, y: 537, w: 70, h: 46 },
    { id: "audioRepo", label: "Audio\nRepository", sub: "AudioStorageFirebase", x: 965, y: 533, w: 70, h: 46 },
    { id: "voiceRecorder", label: "Voice\nRecorder", sub: "AndroidVoiceRecorder", x: 1086, y: 535, w: 70, h: 46 },
    { id: "voicePlayer", label: "Voice\nPlayer", sub: "AndroidVoicePlayer", x: 1177, y: 535, w: 70, h: 46 },

    // Third parties
    { id: "firebaseAuth", label: "Firebase Auth", kind: "plain", x: 380, y: 659, size: 11 },
    { id: "firestore", label: "Firestore", kind: "plain", x: 609, y: 662, size: 11 },
    { id: "firebaseStorage", label: "Firebase Storage", kind: "plain", x: 964, y: 667, size: 11 },
    { id: "arcore", label: "ARCore", kind: "plain", x: 1840, y: 665, size: 11 },
    { id: "sceneview", label: "SceneView", kind: "plain", x: 1955, y: 665, size: 11 },
  ],

  edges: [
    // Screen <-> ViewModel
    ...["login", "signup", "forgot", "profile",
        "createEvent", "eventsOverview", "eventDetails", "editEvent", "joinEvent",
        "createTask", "tasksOverview", "taskDetails", "editTask", "myTasks",
        "announcementFeed", "announcementDetails", "createAnnouncement",
        "chatsOverview", "chat", "createChat", "chatDetails", "myChats"]
      .map((p) => ({ from: p + "Screen", to: p + "VM", arrow: "both" })),

    // ViewModel -> DataRepository
    ...["login", "signup", "forgot", "profile",
        "createEvent", "eventsOverview", "eventDetails", "editEvent", "joinEvent",
        "createTask", "tasksOverview", "taskDetails", "editTask", "myTasks",
        "announcementFeed", "announcementDetails", "createAnnouncement",
        "chatsOverview", "chat", "createChat", "chatDetails", "myChats"]
      .map((p) => ({ from: p + "VM@bottom", to: "dataRepo@top" })),

    // Voice notes
    { from: "voiceRoot", to: "voiceController" },
    { from: "voiceController", to: "voiceUI", arrow: "both" },
    { from: "voiceController@bottom", to: "voiceService@top", arrow: "end" },
    { from: [893, 99], via: [[893, 68], [1150, 68]], to: "voiceUI@top", arrow: "end" },
    { from: [955, 197], via: [[955, 215], [1078, 215]], to: "voiceRoot@bottom", arrow: "end" },
    { from: "voiceRecorder@right", via: [[1704, 535], [1704, 266], [1185, 266]], to: [1185, 211], arrow: "end" },
    { from: "voicePlayer@right", via: [[1730, 535], [1730, 256], [1172, 256]], to: [1172, 211], arrow: "end" },

    // AR
    { from: "arEntryScreen@right", to: [1758, 113] },
    { from: "arEntryScreen", to: "arEntryVM", arrow: "both" },
    { from: "arScreen@bottom", to: "arVM@top", arrow: "both" },
    { from: "arEntryVM", to: "arSupport" },
    { from: "arSupport", to: [1836, 648] },
    { from: [1953, 648], via: [[1878, 86]], to: [1841, 86] },
    { from: [1841, 86], to: "arCanvas@right" },
    { from: [1870, 92], to: [1842, 648], arrow: "none" },

    // DataRepository <-> repositories
    { from: "dataRepo@bottom", to: "authRepo@top", arrow: "both" },
    { from: "dataRepo@bottom", to: "eventsRepo@top", arrow: "both" },
    { from: "dataRepo@bottom", to: "userRepo@top", arrow: "both" },
    { from: "dataRepo@bottom", to: "taskRepo@top", arrow: "both" },
    { from: "dataRepo@bottom", to: "chatRepo@top", arrow: "both" },
    { from: "dataRepo@bottom", to: "audioRepo@top", arrow: "both" },

    // Repositories -> third parties
    { from: [380, 648], to: "authRepo@bottom" },
    { from: [609, 648], to: "eventsRepo@bottom" },
    { from: [609, 648], to: "userRepo@bottom" },
    { from: [609, 648], to: "taskRepo@bottom" },
    { from: [609, 648], to: "chatRepo@bottom" },
    { from: "audioRepo@bottom", to: [964, 656] },

    // Edges leaving the visible area at the top (cropped in the original)
    { from: [598, -40], to: [598, 90], arrow: "none" },
    { from: [643, -40], to: [643, 90], arrow: "none" },
    { from: [1093, -40], to: [1093, 163], arrow: "none" },
    { from: [1110, -40], to: [1110, 92], arrow: "none" },
  ],
};
