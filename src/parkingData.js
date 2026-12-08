const baseNeighborhoods = [
  { area: "Σύνταγμα", landmark: "Πλατεία Συντάγματος", latitude: 37.9755, longitude: 23.7348 },
  { area: "Εμπορικό Τρίγωνο", landmark: "Οδός Ερμού", latitude: 37.9769, longitude: 23.7309 },
  { area: "Πλάκα", landmark: "Οδός Κυδαθηναίων", latitude: 37.9725, longitude: 23.7308 },
  { area: "Αναφιώτικα", landmark: "Οδός Στρατώνος", latitude: 37.9721, longitude: 23.7278 },
  { area: "Μοναστηράκι", landmark: "Πλατεία Μοναστηρακίου", latitude: 37.9763, longitude: 23.7255 },
  { area: "Ψυρρή", landmark: "Οδός Καραϊσκάκη", latitude: 37.9784, longitude: 23.7246 },
  { area: "Θησείο", landmark: "Οδός Αποστόλου Παύλου", latitude: 37.9764, longitude: 23.7209 },
  { area: "Κεραμεικός", landmark: "Πλατεία Κεραμεικού", latitude: 37.9785, longitude: 23.7136 },
  { area: "Γκάζι", landmark: "Οδός Βουτάδων", latitude: 37.9781, longitude: 23.7117 },
  { area: "Ομόνοια", landmark: "Πλατεία Ομονοίας", latitude: 37.9842, longitude: 23.7284 },
  { area: "Μεταξουργείο", landmark: "Πλατεία Αυδή", latitude: 37.9857, longitude: 23.7215 },
  { area: "Σταθμός Λαρίσης", landmark: "Πλατεία Καραϊσκάκη", latitude: 37.9924, longitude: 23.7217 },
  { area: "Βικτώρια", landmark: "Πλατεία Βικτωρίας", latitude: 37.9933, longitude: 23.7292 },
  { area: "Άγιος Παντελεήμονας", landmark: "Πλατεία Αγίου Παντελεήμονα", latitude: 37.9941, longitude: 23.7268 },
  { area: "Πλατεία Αττικής", landmark: "Πλατεία Αττικής", latitude: 37.9991, longitude: 23.7229 },
  { area: "Κυψέλη", landmark: "Οδός Φωκίωνος Νέγρη", latitude: 37.993, longitude: 23.7344 },
  { area: "Άνω Κυψέλη", landmark: "Οδός Αγίας Ζώνης", latitude: 37.999, longitude: 23.741 },
  { area: "Γκύζη", landmark: "Πλατεία Γκύζη", latitude: 37.9894, longitude: 23.7391 },
  { area: "Πολύγωνο", landmark: "Οδός Ευελπίδων", latitude: 37.992, longitude: 23.742 },
  { area: "Νεάπολη Εξαρχείων", landmark: "Οδός Ιπποκράτους", latitude: 37.9825, longitude: 23.7382 },
  { area: "Εξάρχεια", landmark: "Πλατεία Εξαρχείων", latitude: 37.9861, longitude: 23.7348 },
  { area: "Κολωνάκι", landmark: "Πλατεία Κολωνακίου", latitude: 37.9799, longitude: 23.7408 },
  { area: "Λυκαβηττός", landmark: "Οδός Δεινοκράτους", latitude: 37.9797, longitude: 23.746 },
  { area: "Πεδίον του Άρεως", landmark: "Λεωφόρος Αλεξάνδρας", latitude: 37.991, longitude: 23.735 },
  { area: "Άγιος Νικόλαος", landmark: "Πλατεία Αγίου Νικολάου", latitude: 38.001, longitude: 23.731 },
  { area: "Κάτω Πατήσια", landmark: "Σταθμός Κάτω Πατησίων", latitude: 38.011, longitude: 23.728 },
  { area: "Άνω Πατήσια", landmark: "Σταθμός Άνω Πατησίων", latitude: 38.023, longitude: 23.735 },
  { area: "Άγιος Ελευθέριος", landmark: "Σταθμός Αγίου Ελευθερίου", latitude: 38.008, longitude: 23.733 },
  { area: "Προμπονά", landmark: "Οδός Ανθέων", latitude: 38.018, longitude: 23.724 },
  { area: "Ριζούπολη", landmark: "Οδός Ηρακλείου", latitude: 38.022, longitude: 23.746 },
  { area: "Σεπόλια", landmark: "Σταθμός Σεπολίων", latitude: 38.005, longitude: 23.708 },
  { area: "Κολωνός", landmark: "Πλατεία Κολωνού", latitude: 37.991, longitude: 23.713 },
  { area: "Ακαδημία Πλάτωνος", landmark: "Αρχαιολογικό Πάρκο Ακαδημίας Πλάτωνος", latitude: 37.989, longitude: 23.708 },
  { area: "Αττική", landmark: "Πλατεία Αττικής", latitude: 37.999, longitude: 23.722 },
  { area: "Ρουφ", landmark: "Σιδηροδρομικός Σταθμός Ρουφ", latitude: 37.982, longitude: 23.704 },
  { area: "Βοτανικός", landmark: "Οδός Αγίας Άννης", latitude: 37.979, longitude: 23.699 },
  { area: "Πετράλωνα", landmark: "Πλατεία Ηούς", latitude: 37.9683, longitude: 23.7101 },
  { area: "Άνω Πετράλωνα", landmark: "Οδός Τρώων", latitude: 37.968, longitude: 23.717 },
  { area: "Κάτω Πετράλωνα", landmark: "Σταθμός Πετραλώνων", latitude: 37.965, longitude: 23.708 },
  { area: "Κουκάκι", landmark: "Οδός Βεΐκου", latitude: 37.9645, longitude: 23.7275 },
  { area: "Μακρυγιάννη", landmark: "Μουσείο Ακρόπολης", latitude: 37.9684, longitude: 23.7301 },
  { area: "Νέος Κόσμος", landmark: "Σταθμός Μετρό Νέος Κόσμος", latitude: 37.9584, longitude: 23.729 },
  { area: "Άγιος Ιωάννης", landmark: "Σταθμός Μετρό Αγίου Ιωάννη", latitude: 37.958, longitude: 23.735 },
  { area: "Μετς", landmark: "Οδός Μάρκου Μουσούρου", latitude: 37.9646, longitude: 23.7382 },
  { area: "Παγκράτι", landmark: "Πλατεία Προσκόπων", latitude: 37.9679, longitude: 23.7448 },
  { area: "Άγιος Αρτέμιος", landmark: "Πλατεία Αγίου Αρτεμίου", latitude: 37.963, longitude: 23.747 },
  { area: "Γούβα", landmark: "Οδός Βουλιαγμένης", latitude: 37.960, longitude: 23.741 },
  { area: "Ιλίσια", landmark: "Πλατεία Μαδρίτης", latitude: 37.9764, longitude: 23.7557 },
  { area: "Γουδή", landmark: "Πλατεία Ελευθερίας", latitude: 37.981, longitude: 23.769 },
  { area: "Ελληνορώσων", landmark: "Πλατεία Ελευθερίας", latitude: 37.991, longitude: 23.766 },
  { area: "Αμπελόκηποι", landmark: "Πλατεία Μαβίλη", latitude: 37.9901, longitude: 23.7545 },
  { area: "Πανόρμου", landmark: "Σταθμός Μετρό Πανόρμου", latitude: 37.993, longitude: 23.763 },
  { area: "Ερυθρός Σταυρός", landmark: "Νοσοκομείο Ερυθρού Σταυρού", latitude: 37.985, longitude: 23.769 },
  { area: "Εθνική Πινακοθήκη", landmark: "Εθνική Πινακοθήκη", latitude: 37.975, longitude: 23.747 },
  { area: "Ακαδημία", landmark: "Ακαδημία Αθηνών", latitude: 37.9805, longitude: 23.734 },
  { area: "Κάνιγγος", landmark: "Πλατεία Κάνιγγος", latitude: 37.984, longitude: 23.734 },
  { area: "Πλατεία Αμερικής", landmark: "Πλατεία Αμερικής", latitude: 37.999, longitude: 23.735 },
  { area: "Κλωναρίδου", landmark: "Πάρκο Κλωναρίδου", latitude: 38.006, longitude: 23.735 },
  { area: "Πλατεία Καραμανλάκη", landmark: "Πλατεία Καραμανλάκη", latitude: 38.005, longitude: 23.729 },
  { area: "Πλατεία Κολιάτσου", landmark: "Πλατεία Κολιάτσου", latitude: 38.004, longitude: 23.734 },
  { area: "Λόφος Στρέφη", landmark: "Λόφος Στρέφη", latitude: 37.988, longitude: 23.737 },
  { area: "Λόφος Φιλοπάππου", landmark: "Λόφος Φιλοπάππου", latitude: 37.966, longitude: 23.721 },
  { area: "Ζάππειο", landmark: "Ζάππειο Μέγαρο", latitude: 37.970, longitude: 23.736 },
  { area: "Πλατεία Βάθη", landmark: "Πλατεία Βάθη", latitude: 37.986, longitude: 23.723 },
  { area: "Άγιος Κωνσταντίνος", landmark: "Πλατεία Αγίου Κωνσταντίνου", latitude: 37.984, longitude: 23.724 },
  { area: "Πλατεία Κουμουνδούρου", landmark: "Πλατεία Ελευθερίας", latitude: 37.978, longitude: 23.722 },
  { area: "Πλατεία Αβησσυνίας", landmark: "Πλατεία Αβησσυνίας", latitude: 37.976, longitude: 23.723 },
  { area: "Πλατεία Αγίας Ειρήνης", landmark: "Πλατεία Αγίας Ειρήνης", latitude: 37.977, longitude: 23.727 },
  { area: "Φιλοπάππου", landmark: "Οδός Μισαραλιώτου", latitude: 37.964, longitude: 23.722 },
  { area: "Πλατεία Μαβίλη", landmark: "Πλατεία Μαβίλη", latitude: 37.987, longitude: 23.755 },
  { area: "Πλατεία Μεσολογγίου", landmark: "Πλατεία Μεσολογγίου", latitude: 37.968, longitude: 23.747 },
  { area: "Βαρβάκειος Αγορά", landmark: "Κεντρική Αγορά Αθηνών", latitude: 37.980, longitude: 23.726 },
  { area: "Πλατεία Κλαυθμώνος", landmark: "Πλατεία Κλαυθμώνος", latitude: 37.976, longitude: 23.732 },
  { area: "Πλατεία Συντάγματος - Βουλή", landmark: "Μέγαρο Βουλής", latitude: 37.974, longitude: 23.736 },
];

const requestedNeighborhoods = [
  { area: "Ακρόπολη", landmark: "Ακρόπολη Αθηνών", latitude: 37.9715, longitude: 23.7257 },
  { area: "Νεάπολη", landmark: "Νεάπολη Αθηνών", latitude: 37.9827, longitude: 23.7388 },
  { area: "Πατήσια", landmark: "Πλατεία Πατησίων", latitude: 38.017, longitude: 23.731 },
  { area: "Λαμπρινή", landmark: "Πλατεία Λαμπρινής", latitude: 38.024, longitude: 23.752 },
  { area: "Ελαιώνας", landmark: "Ιερά Οδός Ελαιώνα", latitude: 37.985, longitude: 23.692 },
  { area: "Δουργούτι", landmark: "Πλατεία Δουργούτι", latitude: 37.956, longitude: 23.745 },
  { area: "Μαρούσι", landmark: "Πλατεία Κεφαλληνίας", latitude: 38.0366, longitude: 23.8028 },
  { area: "Κηφισιά", landmark: "Πλατεία Πλατάνου", latitude: 38.074, longitude: 23.811 },
  { area: "Χαλάνδρι", landmark: "Πλατεία Χαλανδρίου", latitude: 38.023, longitude: 23.805 },
  { area: "Αγία Παρασκευή", landmark: "Πλατεία Αγίας Παρασκευής", latitude: 38.005, longitude: 23.82 },
  { area: "Χολαργός", landmark: "Πλατεία Χολαργού", latitude: 38.003, longitude: 23.797 },
  { area: "Παπάγος", landmark: "Πλατεία Παπάγου", latitude: 38.008, longitude: 23.795 },
  { area: "Βριλήσσια", landmark: "Κέντρο Βριλησσίων", latitude: 38.033, longitude: 23.83 },
  { area: "Μελίσσια", landmark: "Κέντρο Μελισσίων", latitude: 38.05, longitude: 23.835 },
  { area: "Πεύκη", landmark: "Πλατεία Πεύκης", latitude: 38.063, longitude: 23.796 },
  { area: "Λυκόβρυση", landmark: "Κέντρο Λυκόβρυσης", latitude: 38.076, longitude: 23.778 },
  { area: "Νέα Ιωνία", landmark: "Πλατεία Περισσού", latitude: 38.036, longitude: 23.753 },
  { area: "Νέο Ηράκλειο", landmark: "Κέντρο Ηρακλείου", latitude: 38.054, longitude: 23.765 },
  { area: "Μεταμόρφωση", landmark: "Πλατεία Μεταμόρφωσης", latitude: 38.067, longitude: 23.757 },
  { area: "Φιλοθέη", landmark: "Πλατεία Φιλοθέης", latitude: 38.029, longitude: 23.787 },
  { area: "Ψυχικό", landmark: "Πλατεία Ψυχικού", latitude: 38.013, longitude: 23.775 },
  { area: "Νέο Ψυχικό", landmark: "Κέντρο Νέου Ψυχικού", latitude: 38.007, longitude: 23.783 },
  { area: "Νέα Ερυθραία", landmark: "Κέντρο Νέας Ερυθραίας", latitude: 38.093, longitude: 23.824 },
  { area: "Εκάλη", landmark: "Κέντρο Εκάλης", latitude: 38.109, longitude: 23.846 },
  { area: "Δροσιά", landmark: "Κέντρο Δροσιάς", latitude: 38.119, longitude: 23.858 },
  { area: "Άνοιξη", landmark: "Κέντρο Άνοιξης", latitude: 38.132, longitude: 23.858 },
  { area: "Άγιος Στέφανος", landmark: "Κέντρο Αγίου Στεφάνου", latitude: 38.138, longitude: 23.896 },
  { area: "Διόνυσος", landmark: "Κέντρο Διονύσου", latitude: 38.103, longitude: 23.881 },
  { area: "Πεντέλη", landmark: "Κέντρο Πεντέλης", latitude: 38.052, longitude: 23.874 },
  { area: "Καλλιθέα", landmark: "Πλατεία Δαβάκη", latitude: 37.9604, longitude: 23.6977 },
  { area: "Νέα Σμύρνη", landmark: "Πλατεία Νέας Σμύρνης", latitude: 37.945, longitude: 23.714 },
  { area: "Παλαιό Φάληρο", landmark: "Κέντρο Παλαιού Φαλήρου", latitude: 37.931, longitude: 23.704 },
  { area: "Άλιμος", landmark: "Παραλιακός Άλιμος", latitude: 37.917, longitude: 23.72 },
  { area: "Αργυρούπολη", landmark: "Πλατεία Αργυρούπολης", latitude: 37.909, longitude: 23.743 },
  { area: "Ηλιούπολη", landmark: "Πλατεία Ηλιουπόλεως", latitude: 37.928, longitude: 23.755 },
  { area: "Γλυφάδα", landmark: "Πλατεία Γλυφάδας", latitude: 37.881, longitude: 23.744 },
  { area: "Βούλα", landmark: "Κέντρο Βούλας", latitude: 37.843, longitude: 23.768 },
  { area: "Βουλιαγμένη", landmark: "Παραλία Βουλιαγμένης", latitude: 37.812, longitude: 23.783 },
  { area: "Βάρη", landmark: "Κέντρο Βάρης", latitude: 37.826, longitude: 23.798 },
  { area: "Ελληνικό", landmark: "Κέντρο Ελληνικού", latitude: 37.893, longitude: 23.737 },
  { area: "Μοσχάτο", landmark: "Πλατεία Μοσχάτου", latitude: 37.955, longitude: 23.677 },
  { area: "Ταύρος", landmark: "Πλατεία Ταύρου", latitude: 37.972, longitude: 23.691 },
  { area: "Άγιος Δημήτριος", landmark: "Πλατεία Αγίου Δημητρίου", latitude: 37.934, longitude: 23.728 },
  { area: "Βύρωνας", landmark: "Πλατεία Βύρωνα", latitude: 37.958, longitude: 23.758 },
  { area: "Καισαριανή", landmark: "Κέντρο Καισαριανής", latitude: 37.967, longitude: 23.77 },
  { area: "Δάφνη", landmark: "Πλατεία Δάφνης", latitude: 37.948, longitude: 23.738 },
  { area: "Υμηττός", landmark: "Κέντρο Υμηττού", latitude: 37.951, longitude: 23.75 },
  { area: "Ζωγράφου", landmark: "Πλατεία Ζωγράφου", latitude: 37.973, longitude: 23.773 },
  { area: "Γέρακας", landmark: "Κέντρο Γέρακα", latitude: 38.012, longitude: 23.856 },
  { area: "Παλλήνη", landmark: "Κέντρο Παλλήνης", latitude: 38.004, longitude: 23.88 },
  { area: "Αγία Βαρβάρα (Δυτικά)", landmark: "Κέντρο Αγίας Βαρβάρας", latitude: 37.991, longitude: 23.657 },
  { area: "Παιανία", landmark: "Κέντρο Παιανίας", latitude: 37.951, longitude: 23.854 },
  { area: "Κορωπί", landmark: "Κέντρο Κρωπίας", latitude: 37.9, longitude: 23.873 },
  { area: "Σπάτα", landmark: "Κέντρο Σπάτων", latitude: 37.964, longitude: 23.923 },
  { area: "Ραφήνα", landmark: "Λιμένας Ραφήνας", latitude: 38.022, longitude: 24.008 },
  { area: "Νέα Μάκρη", landmark: "Κέντρο Νέας Μάκρης", latitude: 38.087, longitude: 23.977 },
  { area: "Μαραθώνας", landmark: "Κέντρο Μαραθώνα", latitude: 38.153, longitude: 23.957 },
  { area: "Μαρκόπουλο", landmark: "Κέντρο Μαρκοπούλου", latitude: 37.894, longitude: 23.936 },
  { area: "Καλύβια", landmark: "Κέντρο Καλυβίων", latitude: 37.838, longitude: 23.928 },
  { area: "Κερατέα", landmark: "Κέντρο Κερατέας", latitude: 37.806, longitude: 23.976 },
  { area: "Λαύριο", landmark: "Λιμένας Λαυρίου", latitude: 37.715, longitude: 24.056 },
  { area: "Γλυκά Νερά", landmark: "Κέντρο Γλυκών Νερών", latitude: 37.994, longitude: 23.843 },
  { area: "Ανθούσα", landmark: "Κέντρο Ανθούσας", latitude: 38.026, longitude: 23.863 },
  { area: "Περιστέρι", landmark: "Πλατεία Περιστερίου", latitude: 38.012, longitude: 23.692 },
  { area: "Ίλιον", landmark: "Κέντρο Ιλίου", latitude: 38.035, longitude: 23.705 },
  { area: "Αιγάλεω", landmark: "Κέντρο Αιγάλεω", latitude: 37.992, longitude: 23.678 },
  { area: "Χαϊδάρι", landmark: "Κέντρο Χαϊδαρίου", latitude: 37.998, longitude: 23.649 },
  { area: "Πετρούπολη", landmark: "Κέντρο Πετρούπολης", latitude: 38.044, longitude: 23.684 },
  { area: "Άγιοι Ανάργυροι", landmark: "Κέντρο Αγίων Αναργύρων", latitude: 38.022, longitude: 23.716 },
  { area: "Καματερό", landmark: "Κέντρο Καματερού", latitude: 38.052, longitude: 23.711 },
  { area: "Αγία Βαρβάρα", landmark: "Κέντρο Αγίας Βαρβάρας", latitude: 37.992, longitude: 23.659 },
  { area: "Αχαρνές", landmark: "Κέντρο Αχαρνών", latitude: 38.081, longitude: 23.738 },
  { area: "Φυλή", landmark: "Κέντρο Φυλής", latitude: 38.102, longitude: 23.669 },
  { area: "Άνω Λιόσια", landmark: "Κέντρο Άνω Λιοσίων", latitude: 38.063, longitude: 23.685 },
  { area: "Ζεφύρι", landmark: "Κέντρο Ζεφυρίου", latitude: 38.064, longitude: 23.712 },
  { area: "Ασπρόπυργος", landmark: "Κέντρο Ασπροπύργου", latitude: 38.061, longitude: 23.588 },
  { area: "Ελευσίνα", landmark: "Αρχαία Ελευσίνα", latitude: 38.041, longitude: 23.54 },
  { area: "Πειραιάς", landmark: "Πλατεία Κοραή", latitude: 37.944, longitude: 23.647 },
  { area: "Νίκαια", landmark: "Πλατεία Νίκαιας", latitude: 37.966, longitude: 23.65 },
  { area: "Κορυδαλλός", landmark: "Κέντρο Κορυδαλλού", latitude: 37.982, longitude: 23.649 },
  { area: "Κερατσίνι", landmark: "Κέντρο Κερατσινίου", latitude: 37.963, longitude: 23.619 },
  { area: "Δραπετσώνα", landmark: "Κέντρο Δραπετσώνης", latitude: 37.949, longitude: 23.625 },
  { area: "Άγιος Ιωάννης Ρέντης", landmark: "Κέντρο Αιγίου Ιωάννη Ρέντη", latitude: 37.969, longitude: 23.665 },
  { area: "Πέραμα", landmark: "Κέντρο Περάματος", latitude: 37.968, longitude: 23.567 },
];

const neighborhoods = [...new Map(
  [...baseNeighborhoods, ...requestedNeighborhoods].map((neighborhood) => [
    neighborhood.area,
    neighborhood,
  ]),
).values()];

const syntagmaCoordinates = [37.9755, 23.7348];
const facilityNames = ["Κεντρικό", "Πλατείας", "Δημοτικό", "Αγοράς"];

function distanceFromSyntagma(latitude, longitude) {
  const [originLatitude, originLongitude] = syntagmaCoordinates;
  const latitudeDelta = ((latitude - originLatitude) * Math.PI) / 180;
  const longitudeDelta = ((longitude - originLongitude) * Math.PI) / 180;
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos((originLatitude * Math.PI) / 180) *
      Math.cos((latitude * Math.PI) / 180) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(haversine));
}

export const parkingSpots = neighborhoods.flatMap((neighborhood, areaIndex) => {
  const parkingCount = 2 + (areaIndex % 3);
  return Array.from({ length: parkingCount }, (_, facilityIndex) => {
    const latitudeOffset = (facilityIndex - (parkingCount - 1) / 2) * 0.001;
    const longitudeOffset =
      (facilityIndex % 2 === 0 ? -1 : 1) *
      (Math.floor(facilityIndex / 2) + 1) *
      0.0007;
    const latitude = neighborhood.latitude + latitudeOffset;
    const longitude = neighborhood.longitude + longitudeOffset;
    const current = 2 + ((areaIndex + facilityIndex) % 3);
    const type =
      (areaIndex + facilityIndex) % 3 === 0 ? "Δημόσιο" : "Ιδιωτικό";
    const distance = distanceFromSyntagma(latitude, longitude);

    return {
      id: `${areaIndex + 1}-${facilityIndex + 1}`,
      area: neighborhood.area,
      landmark: neighborhood.landmark,
      facility: `${facilityNames[facilityIndex]} ${facilityIndex + 1}`,
      name: `Parking ${facilityIndex + 1} — ${neighborhood.area}`,
      address: `${neighborhood.landmark}, ${neighborhood.area}, Αθήνα`,
      latitude,
      longitude,
      total: 24 + ((areaIndex * 7 + facilityIndex * 11) % 48),
      current,
      price: `€${(1.5 + ((areaIndex + facilityIndex) % 6) * 0.2).toFixed(2).replace(".", ",")}`,
      type,
      openingHours: ["24 ώρες", "06:00–23:00", "07:00–22:00"][(areaIndex + facilityIndex) % 3],
      covered: (areaIndex + facilityIndex) % 2 === 0,
      evCharging: (areaIndex + facilityIndex) % 4 === 0,
      accessibleSpaces: 2 + ((areaIndex + facilityIndex) % 5),
      distance: `${Math.max(0.1, distance).toFixed(1).replace(".", ",")} km`,
    };
  });
});

export function getAvailableSpaces(spot, isFuture, selectedTime, selectedDate) {
  if (!isFuture) return spot.current;
  const [hour, minute] = selectedTime.split(":").map(Number);
  const timeInMinutes = hour * 60 + minute;
  const dailyAvailabilityWave = Math.cos(
    ((timeInMinutes - 180) / 1440) * Math.PI * 2,
  );
  const date = selectedDate ? new Date(`${selectedDate}T12:00:00`) : new Date();
  const weeklyAvailabilityWave = Math.sin(
    (date.getDay() / 7) * Math.PI * 2 + Number(spot.id.split("-")[0]),
  );
  const timeAdjustment = Math.round(((dailyAvailabilityWave + 1) / 2) * 3);
  const dayAdjustment = Math.round(((weeklyAvailabilityWave + 1) / 2) * 2);
  let forecast = 2 + ((spot.current - 2 + timeAdjustment + dayAdjustment) % 3);
  if (forecast === spot.current) forecast = 2 + (forecast % 3);
  return Math.min(spot.total, forecast);
}
