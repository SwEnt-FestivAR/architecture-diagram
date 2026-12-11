// FestivAR architecture diagram — data only.
// Edit this file to change what is drawn and what is connected to what.
// (The previous version of the diagram is kept in previous/diagram.js.)
//
// Coordinates are in diagram units (the canvas is ~2580 x 720).
// Nodes:  { id, label, x, y, w, h, kind, sub, size, subSize }
//   x, y      = centre of the box
//   kind      = "box" (rounded, default) | "plain" (text only) | "dashed" (dashed box)
//   sub       = optional small caption in a dashed inner box (implementation class)
// Groups: { label, x1, y1, x2, y2 } — dashed frames with a small title above.
// Edges:  { from, to, via, arrow, dashed }
//   from / to = node id, optionally with a side: "loginVM@bottom" (top|bottom|left|right)
//               or a raw point [x, y]
//   via       = optional list of [x, y] bend points
//   arrow     = "end" (default) | "start" | "both" | "none"
//   dashed    = true for "uses shared UI component / app-startup wiring / navigation"

(function () {
  const SY = 142; // screen row (UI layer)
  const VY = 228; // viewmodel row
  const SH = 30;

  function pair(prefix, x, screen, vm, w = 34) {
    return [
      { id: prefix + "Screen", label: screen, x, y: SY, w, h: SH },
      { id: prefix + "VM", label: vm, x, y: VY, w, h: SH },
    ];
  }
  function repo(id, label, sub, x, w = 76) {
    return { id, label, sub, x, y: 482, w, h: 46 };
  }
  function third(id, label, x, y) {
    return { id, label, kind: "plain", x, y, size: 10 };
  }

  const nodes = [
    // ---------- UI + ViewModel layers ----------
    { id: "appStartup", label: "App startup:\nFestivARApplication\n+ MainActivity", x: 245, y: SY, w: 80, h: 40, size: 6 },

    // Authentication
    ...pair("login", 320, "Login\nScreen", "Login\nViewModel"),
    ...pair("signup", 362, "Sign-up\nScreen", "SignUp\nViewModel"),
    ...pair("forgot", 410, "ForgotPassword\nScreen", "ForgotPassword\nViewModel", 46),
    // Profile
    ...pair("profile", 478, "Profile\nScreen", "Profile\nViewModel"),
    // Events (Create / Edit side by side: they share EventImageHandler)
    ...pair("createEvent", 540, "Create\nEvent\nScreen", "Create\nEvent\nViewModel"),
    ...pair("editEvent", 582, "Edit\nEvent\nScreen", "Edit\nEvent\nViewModel"),
    ...pair("eventsOverview", 624, "Events\nOverview\nScreen", "Events\nOverview\nViewModel"),
    ...pair("eventDetails", 666, "Event\nDetails\nScreen", "Event\nDetails\nViewModel"),
    ...pair("joinEvent", 708, "Join\nEvent\nScreen", "Join\nEvent\nViewModel"),
    ...pair("eventMap", 750, "Event\nMap\nScreen", "Event\nMap\nViewModel"),
    { id: "eventImageHandler", label: "EventImage\nHandler", x: 561, y: 270, w: 30, h: 15, size: 4 },
    // Tasks
    ...pair("createTask", 812, "Create\nTask\nScreen", "Create\nTask\nViewModel"),
    ...pair("editTask", 854, "Edit\nTask\nScreen", "Edit\nTask\nViewModel"),
    ...pair("tasksOverview", 896, "Tasks\nOverview\nScreen", "Tasks\nOverview\nViewModel"),
    ...pair("taskDetails", 938, "Task\nDetails\nScreen", "Task\nDetails\nViewModel"),
    ...pair("myTasks", 980, "My\nTasks\nScreen", "My\nTasks\nViewModel"),
    ...pair("taskMap", 1022, "Task\nMap\nScreen", "Task\nMap\nViewModel"),
    ...pair("taskLocation", 1064, "Task\nLocation\nScreen", "Task\nLocation\nViewModel"),
    // VoiceNote
    { id: "voiceUI", label: "VoiceNote UI", sub: "VoiceNoteSection · Player\nRecordBar", x: 1144, y: SY, w: 76, h: SH },
    { id: "voiceController", label: "VoiceNoteController", x: 1144, y: VY, w: 60, h: 16 },
    { id: "voiceServices", label: "VoiceNoteServices", x: 1144, y: 272, w: 70, h: 14 },
    // Announcements
    ...pair("announcementFeed", 1232, "Announcement\nFeed\nScreen", "Announcement\nFeed\nViewModel", 44),
    ...pair("announcementDetails", 1282, "Announcement\nDetails\nScreen", "Announcement\nDetails\nViewModel", 44),
    ...pair("createAnnouncement", 1332, "Create\nAnnouncement\nScreen", "Create\nAnnouncement\nViewModel", 44),
    ...pair("editAnnouncement", 1382, "Edit\nAnnouncement\nScreen", "Edit\nAnnouncement\nViewModel", 44),
    // Chats
    ...pair("chatsOverview", 1448, "Chats\nOverview\nScreen", "Chats\nOverview\nViewModel", 40),
    ...pair("chat", 1494, "Chat\nScreen", "Chat\nViewModel", 40),
    ...pair("createChat", 1540, "Create\nChat\nScreen", "Create\nChat\nViewModel", 40),
    ...pair("editChat", 1586, "Edit\nChat\nScreen", "Edit\nChat\nViewModel", 40),
    ...pair("chatDetails", 1632, "Chat\nDetails\nScreen", "Chat\nDetails\nViewModel", 40),
    ...pair("myChats", 1678, "My Chats\nScreen", "My Chats\nViewModel", 40),
    // AR
    { id: "arEntryScreen", label: "ArEntry\nScreen", x: 1740, y: SY, w: 40, h: SH },
    { id: "arScreen", label: "Ar\nScreen", x: 1790, y: SY, w: 40, h: SH },
    { id: "arCamera", label: "ArCamera", x: 1840, y: SY, w: 40, h: SH },
    { id: "arEntryVM", label: "ArEntry\nViewModel", x: 1740, y: VY, w: 40, h: SH },
    { id: "arVM", label: "Ar\nViewModel", x: 1790, y: VY, w: 40, h: SH },
    // Map components (shared)
    { id: "mapCard", label: "MapCard", x: 1904, y: SY, w: 44, h: SH },
    { id: "fullScreenMap", label: "FullScreen\nMap", x: 1954, y: SY, w: 44, h: SH },
    { id: "locationScreen", label: "Location\nScreen", x: 2010, y: SY, w: 44, h: SH },
    { id: "festivarMap", label: "FestivarMap", x: 2066, y: SY, w: 44, h: SH },
    { id: "locationSearchField", label: "LocationSearch\nField", x: 2124, y: SY, w: 50, h: SH },
    { id: "locationFormVM", label: "LocationForm\nViewModel", x: 1920, y: VY, w: 56, h: SH },
    { id: "locationSearch", label: "LocationSearch", x: 2124, y: VY, w: 50, h: SH },
    // Offline UI
    { id: "localIsOnline", label: "LocalIsOnline\n(shared online\nstate)", x: 2200, y: SY, w: 48, h: SH },
    { id: "onlineOnly", label: "OfflineBanner /\nOnlineOnly", x: 2256, y: SY, w: 50, h: SH },
    { id: "editDeleteMenu", label: "EditDelete\nMenu", x: 2314, y: SY, w: 50, h: SH },

    // ---------- Data layer ----------
    { id: "dataRepo", label: "DataRepository", x: 1052, y: 381, w: 1504, h: 90, size: 30, labelDy: -18 },
    {
      id: "dataRepoFirebase", label: "DataRepositoryFirebase", kind: "dashed", x: 1052, y: 401, w: 520, h: 40, size: 10, subSize: 5,
      sub: "authRepository · eventsRepository · tasksRepository · usersRepository · chatRepository · audioRepository\nimageStorage · placedObjectsRepository · siteAreasRepository · pendingChanges · isOnline()",
    },

    repo("authRepo", "Authentication\nRepository", "AuthRepositoryFirebase", 720),
    repo("eventsRepo", "Events\nRepository", "EventRepositoryFirebase", 810),
    repo("userRepo", "User\nRepository", "UsersRepositoryFirebase", 890),
    repo("taskRepo", "Task\nRepository", "TaskRepositoryFirebase", 970),
    repo("chatRepo", "Chat\nRepository", "ChatRepositoryFirebase", 1050),
    repo("placedObjectsRepo", "PlacedObjects\nRepository", "PlacedObjectsRepositoryFirebase", 1140),
    repo("siteAreasRepo", "SiteAreas\nRepository", "SiteAreasRepositoryFirebase", 1230),
    repo("imageStorage", "Image\nStorage", "ImageStorageFirebase", 1320),
    { id: "storageRetries", label: "Storage\nRetries", x: 1395, y: 482, w: 46, h: 30, size: 6 },
    repo("audioRepo", "Audio\nRepository", "AudioStorageFirebase", 1470),
    repo("voiceRecorder", "Voice\nRecorder", "AndroidVoiceRecorder", 1560),
    repo("voicePlayer", "Voice\nPlayer", "AndroidVoicePlayer", 1640),

    repo("arSupport", "ArSupport", "ArSupportProvider", 1904, 70),
    repo("headingSource", "Heading\nSource", "CompassHeadingSource", 1979, 64),
    repo("locationRepo", "Location\nRepository", "NominatimLocationRepository", 2124, 80),

    // Offline (data layer)
    { id: "pendingSync", label: "PendingChanges\nSync", x: 320, y: 480, w: 80, h: 34, size: 7 },
    { id: "pendingStore", label: "PendingChanges\nStore", x: 440, y: 480, w: 84, h: 34, size: 7 },
    { ...repo("connectivityRepo", "Connectivity\nRepository", "ConnectivityRepositoryAndroid", 610, 100) },
    {
      id: "replayers", label: "Replayers", x: 330, y: 572, w: 130, h: 46, subSize: 4.5,
      sub: "TaskActionReplayer · EventCreationReplayer\nMemberActionReplayer · ChatMessageReplayer\nEditReplayer",
    },
    { id: "firestoreCache", label: "FirestoreReads /\nFirestoreCache", x: 520, y: 572, w: 90, h: 40, size: 7 },

    // ---------- Third parties ----------
    third("deviceFileStorage", "Device file storage", 425, 700),
    third("firestoreOfflineCache", "Firestore offline cache", 535, 668),
    third("connectivityManager", "Android\nConnectivityManager", 655, 700),
    third("firebaseAuth", "Firebase Auth", 700, 668),
    third("credentialManager", "Credential Manager\n(Google Sign-In)", 790, 700),
    third("firestore", "Firestore", 970, 690),
    third("firebaseStorage", "Firebase Storage", 1395, 690),
    third("mediaRecorderPlayer", "Android MediaRecorder /\nMediaPlayer", 1600, 690),
    third("sceneview", "SceneView", 1840, 700),
    third("arcore", "ARCore", 1906, 668),
    third("sensors", "Android sensors\n(compass)", 1979, 700),
    third("googleMaps", "Google Maps SDK", 2050, 668),
    third("nominatim", "Nominatim", 2140, 700),
  ];

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const top = (id) => byId[id].y - byId[id].h / 2;
  const bottom = (id) => byId[id].y + byId[id].h / 2;
  const cx = (id) => byId[id].x;

  const both = (a, b) => ({ from: a, to: b, arrow: "both" });
  const dep = (a, b, via) => ({ from: a, to: b, via });
  const dash = (a, b, via) => ({ from: a, to: b, via, dashed: true });
  // Dashed edge routed over the top of the diagram: up from `src`, along `busY`, down into `dst`.
  function topBus(src, srcDx, busY, dst, dstDx = 0) {
    const sx = cx(src) + srcDx, dx = cx(dst) + dstDx;
    return { from: [sx, top(src)], via: [[sx, busY], [dx, busY]], to: [dx, top(dst)], dashed: true };
  }

  const screenPairs = [
    "login", "signup", "forgot", "profile",
    "createEvent", "editEvent", "eventsOverview", "eventDetails", "joinEvent", "eventMap",
    "createTask", "editTask", "tasksOverview", "taskDetails", "myTasks", "taskMap", "taskLocation",
    "announcementFeed", "announcementDetails", "createAnnouncement", "editAnnouncement",
    "chatsOverview", "chat", "createChat", "editChat", "chatDetails", "myChats",
  ];

  // Bus heights in the top margin (one per source so lines stay readable)
  const BUS = {
    startupOnline: 4, editDelete: 12, onlineOnly: 20, localIsOnline: 28, locationField: 36, fullScreenMap: 44,
    locationScreen: 52, mapCard: 60, arNav: 68, taskNav: 76, voice: 84, startupVoice: 92,
  };

  const XR = 1816; // vertical lane just right of DataRepository

  const edges = [
    // ---- A. Screen <-> ViewModel ----
    ...screenPairs.map((p) => both(p + "Screen", p + "VM")),
    both("arEntryScreen", "arEntryVM"),
    both("arScreen", "arVM"),
    dep("arScreen", "arCamera"),
    both("voiceUI", "voiceController"),

    // ---- B. ViewModel -> DataRepository ----
    ...screenPairs.map((p) => dep(p + "VM@bottom", "dataRepo@top")),
    dep("arVM@bottom", "dataRepo@top"),
    dep([1732, bottom("arEntryVM")], [1732, top("dataRepo")]), // reads the role via eventsRepository
    dep([1746, bottom("arEntryVM")], "arSupport@top", [[1746, 316], [1904, 316]]),
    dep("locationSearch@bottom", "locationRepo@top"),

    // ---- C. Inside the ViewModel layer ----
    dep([548, bottom("createEventVM")], [554, top("eventImageHandler")]),
    dep([574, bottom("editEventVM")], [568, top("eventImageHandler")]),
    dep("eventImageHandler@bottom", "dataRepo@top"),
    ...[["createEventVM", -10], ["editEventVM", 10], ["createTaskVM", -10], ["editTaskVM", 10]].map(([id, d]) =>
      dep([cx(id) + d, bottom(id)], "locationFormVM@bottom", [[cx(id) + d, 300], [1920, 300]])),
    dep("locationFormVM", "locationSearch"),
    dep([946, bottom("taskDetailsVM")], "voiceController@left", [[946, 258], [1104, 258], [1104, 228]]),
    dep([1486, bottom("chatVM")], "voiceServices@right", [[1486, 258], [1186, 258], [1186, 272]]),
    dep("voiceController@bottom", "voiceServices@top"),
    ...[["audioRepo", 10], ["voiceRecorder", 0], ["voicePlayer", 0]].map(([id, d]) =>
      dep("voiceServices@bottom", [cx(id) + d, top(id)], [[1144, 308], [XR, 308], [XR, 442], [cx(id) + d, 442]])),
    dep([1798, bottom("arVM")], "headingSource@top", [[1798, 324], [1979, 324]]),

    // ---- D. UI -> shared components / navigation (dashed, routed over the top) ----
    // Voice note
    topBus("taskDetailsScreen", 2, BUS.voice, "voiceUI", -16),
    topBus("chatScreen", 0, BUS.voice, "voiceUI", 16),
    // Maps
    topBus("eventDetailsScreen", -1, BUS.mapCard, "mapCard"),
    topBus("taskDetailsScreen", -6, BUS.mapCard, "mapCard"),
    ...["eventMap", "taskMap"].map((p) => topBus(p + "Screen", 0, BUS.fullScreenMap, "fullScreenMap")),
    ...["createEvent", "editEvent", "createTask", "editTask"].map((p) => topBus(p + "Screen", 6, BUS.locationField, "locationSearchField")),
    topBus("taskLocationScreen", 6, BUS.locationScreen, "locationScreen"),
    dash("locationScreen@left", "fullScreenMap@right"),
    dash([1904, bottom("mapCard")], [2058, bottom("festivarMap")], [[1904, 168], [2058, 168]]),
    dash([1954, bottom("fullScreenMap")], [2058, bottom("festivarMap")], [[1954, 168], [2058, 168]]),
    dash("locationSearchField@bottom", "locationSearch@top"),
    // Navigation
    topBus("eventDetailsScreen", 4, BUS.arNav, "arEntryScreen"), // "AR view" row of event details
    topBus("taskDetailsScreen", -12, BUS.taskNav, "taskLocationScreen", -6), // "Pin it" button
    dash("arEntryScreen@right", "arScreen@left"),
    // Offline UI — LocalIsOnline is one-way (LocalIsOnline ⇢ target);
    // OnlineOnly / EditDeleteMenu arrows point from the screen to the component it uses.
    ...["login", "signup", "forgot", "profile", "createEvent", "editEvent", "joinEvent", "eventsOverview", "eventDetails",
        "announcementFeed", "announcementDetails", "chatsOverview", "chat", "chatDetails", "myChats"]
      .map((p) => topBus("localIsOnline", 0, BUS.localIsOnline, p + "Screen", -7)),
    topBus("localIsOnline", 0, BUS.localIsOnline, "voiceUI", 0),
    topBus("localIsOnline", 0, BUS.localIsOnline, "editDeleteMenu", -10),
    ...["login", "signup", "forgot", "joinEvent", "eventsOverview", "announcementDetails", "createAnnouncement", "editAnnouncement"]
      .map((p) => ({ ...topBus("onlineOnly", 0, BUS.onlineOnly, p + "Screen", 7), arrow: "start" })),
    ...["eventDetails", "taskDetails", "chatDetails"].map((p) => ({ ...topBus("editDeleteMenu", 10, BUS.editDelete, p + "Screen", 10), arrow: "start" })),

    // ---- E. App startup wiring (dashed) ----
    dash([245, bottom("appStartup")], [300, top("pendingSync")], [[245, 436], [300, 436]]),
    dash([245, bottom("appStartup")], [430, top("pendingStore")], [[245, 436], [430, 436]]),
    dash([245, bottom("appStartup")], [600, top("connectivityRepo")], [[245, 436], [600, 436]]),
    dash([245, bottom("appStartup")], [505, bottom("firestoreCache")], [[245, 604], [505, 604]]),
    dash([245, bottom("appStartup")], "storageRetries@left", [[245, 604], [1364, 604], [1364, 482]]),
    // Enters LocalIsOnline from the left so it can't be mistaken for one of LocalIsOnline's own arrows.
    dash([258, top("appStartup")], [2176, 150], [[258, BUS.startupOnline], [2170, BUS.startupOnline], [2170, 150]]),
    dash([232, top("appStartup")], "voiceServices@left", [[232, BUS.startupVoice], [1094, BUS.startupVoice], [1094, 272]]),

    // ---- F. DataRepository -> repositories ----
    ...["authRepo", "eventsRepo", "userRepo", "taskRepo", "chatRepo", "placedObjectsRepo", "siteAreasRepo", "imageStorage"]
      .map((id) => dep("dataRepo@bottom", id + "@top")),
    dep([1458, 426], [1458, top("audioRepo")]), // deletes a voice note's audio when a task is deleted
    dep([452, 426], [452, top("pendingStore")]),
    dep([625, 426], [625, top("connectivityRepo")]),

    // ---- G. Offline (data layer) ----
    ...["eventsRepo", "userRepo", "taskRepo", "chatRepo"].flatMap((id) => [
      dep([cx(id) - 24, bottom(id)], [615, bottom("connectivityRepo")], [[cx(id) - 24, 517], [615, 517]]),
      dep([cx(id) - 16, bottom(id)], [450, bottom("pendingStore")], [[cx(id) - 16, 525], [450, 525]]),
    ]),
    ...["eventsRepo", "userRepo", "taskRepo", "chatRepo", "placedObjectsRepo", "siteAreasRepo"].map((id) =>
      dep([cx(id) - 8, bottom(id)], [540, top("firestoreCache")], [[cx(id) - 8, 535], [540, 535]])),
    dep("firestoreCache@right", [585, bottom("connectivityRepo")], [[585, 572]]),
    dep([335, bottom("pendingSync")], [575, bottom("connectivityRepo")], [[335, 511], [575, 511]]),
    dep("pendingSync@right", "pendingStore@left"),
    dep([312, bottom("pendingSync")], [312, top("replayers")]),
    dep([330, bottom("replayers")], "firestore@top", [[330, 648], [950, 648]]),

    // ---- H. Data layer -> third parties ----
    dep([710, bottom("authRepo")], "firebaseAuth@top"),
    dep([732, bottom("authRepo")], "credentialManager@top"),
    ...["eventsRepo", "userRepo", "taskRepo", "chatRepo", "placedObjectsRepo", "siteAreasRepo"].map((id) => dep(id + "@bottom", "firestore")),
    dep([540, bottom("firestoreCache")], "firestoreOfflineCache@top"),
    dep("imageStorage@bottom", "firebaseStorage"),
    dep("storageRetries@bottom", "firebaseStorage@top"),
    dep("audioRepo@bottom", "firebaseStorage"),
    dep("voiceRecorder@bottom", "mediaRecorderPlayer"),
    dep("voicePlayer@bottom", "mediaRecorderPlayer"),
    dep([645, bottom("connectivityRepo")], "connectivityManager@top"),
    dep([430, bottom("pendingStore")], "deviceFileStorage@top"),
    dep("headingSource@bottom", "sensors@top"),
    dep("arSupport@bottom", "arcore@top"),
    dep("locationRepo@bottom", "nominatim"),

    // ---- I. UI -> third parties ----
    dep([1840, bottom("arCamera")], "sceneview@top"),
    dep([1850, bottom("arCamera")], "arcore@top", [[1850, 640], [1898, 640]]),
    dep([2074, bottom("festivarMap")], "googleMaps@top", [[2074, 645], [2050, 645]]),
  ];

  window.DIAGRAM = {
    width: 2580,
    height: 720,

    layers: [
      { label: "UI Layer", x: 20, y: 145 },
      { label: "Domain Layer/\nViewModel Layer", x: 20, y: 232 },
      { label: "Data Layer", x: 20, y: 345 },
      { label: "Third Parties\n(API, ect.)", x: 20, y: 675 },
    ],
    separators: [185, 294, 630],

    groups: [
      { label: "Authentication", x1: 293, y1: 110, x2: 438, y2: 288 },
      { label: "Profile", x1: 455, y1: 110, x2: 501, y2: 288 },
      { label: "Events", x1: 517, y1: 110, x2: 773, y2: 288 },
      { label: "Tasks", x1: 789, y1: 110, x2: 1087, y2: 288 },
      { label: "VoiceNote", x1: 1100, y1: 110, x2: 1194, y2: 288 },
      { label: "Announcements", x1: 1204, y1: 110, x2: 1410, y2: 288 },
      { label: "Chats", x1: 1422, y1: 110, x2: 1704, y2: 288 },
      { label: "AR", x1: 1714, y1: 110, x2: 1866, y2: 288 },
      { label: "Map components (shared)", x1: 1876, y1: 110, x2: 2158, y2: 260 },
      { label: "Offline UI", x1: 2168, y1: 110, x2: 2346, y2: 172 },
      { label: "Offline", x1: 256, y1: 450, x2: 668, y2: 614 },
    ],

    legend: {
      x: 2210, y: 340, w: 350,
      items: [
        { arrow: "both", label: "Screen ↔ its ViewModel (state & events)" },
        { arrow: "end", label: "Data dependency (method call, read / write) towards the layer below" },
        { arrow: "end", dashed: true, label: "Uses a shared UI component (map, voice note, offline), app-startup\nwiring (MainActivity / FestivARApplication), or navigation" },
      ],
    },

    nodes,
    edges,
  };
})();
