import List "mo:core/List";
import Principal "mo:core/Principal";
import Migration "migration";
import UserTypes "types/users";
import AlertTypes "types/alerts";
import MsgTypes "types/messaging";
import ResTypes "types/resources";
import InfoTypes "types/infoposts";
import DMTypes "types/direct-messaging";
import AlertLib "lib/alerts";
import MsgLib "lib/messaging";
import DMLib "lib/direct-messaging";
import ResLib "lib/resources";
import InfoLib "lib/infoposts";
import UsersApi "mixins/users-api";
import AlertsApi "mixins/alerts-api";
import MessagingApi "mixins/messaging-api";
import ResourcesApi "mixins/resources-api";
import ResourceResponsesApi "mixins/resource-responses-api";
import InfoPostsApi "mixins/infoposts-api";
import DirectMessagingApi "mixins/direct-messaging-api";





(with migration = Migration.run)
actor {
  // --- Users ---
  let users = List.empty<UserTypes.UserProfile>();

  // --- Alerts & Aid Points ---
  let alerts = List.empty<AlertTypes.Alert>();
  let aidPoints = List.empty<AlertTypes.AidPoint>();
  let nextAlertId = { var value : Nat = 0 };
  let nextAidPointId = { var value : Nat = 0 };

  // --- Messaging ---
  let channels = List.empty<MsgTypes.Channel>();
  let messages = List.empty<MsgTypes.Message>();
  let nextChannelId = { var value : Nat = 0 };
  let nextMessageId = { var value : Nat = 0 };

  // --- Resources ---
  let resources = List.empty<ResTypes.Resource>();
  let nextResourceId = { var value : Nat = 0 };

  // --- Resource Responses ---
  let resourceResponses = List.empty<ResTypes.ResourceResponse>();
  let nextResponseId = { var value : Nat = 0 };

  // --- Info Posts ---
  let posts = List.empty<InfoTypes.InfoPost>();
  let nextPostId = { var value : Nat = 0 };

  // --- Direct Messages ---
  let directMessages = List.empty<DMTypes.DirectMessage>();
  let nextDirectMessageId = { var value : Nat = 0 };

  // --- Reputation / Flags ---
  let flags = List.empty<UserTypes.UserFlag>();
  let nextFlagId = { var value : Nat = 0 };
  let nextRepEntryId = { var value : Nat = 0 };

  // --- Stage 2: Trust Network & Anomaly Detection ---
  let endorsements = List.empty<UserTypes.Endorsement>();
  let verifiedApplications = List.empty<UserTypes.VerifiedApplication>();
  let anomalyReports = List.empty<UserTypes.AnomalyReport>();
  let nextEndorsementId = { var value : Nat = 0 };
  let nextApplicationId = { var value : Nat = 0 };
  let nextAnomalyId = { var value : Nat = 0 };

  // --- Seed Data ---
  let samplePrincipal1 = Principal.fromText("aaaaa-aa");
  let samplePrincipal2 = Principal.fromText("2vxsx-fae");

  // Seed: 3 crisis alerts
  let _a0 = AlertLib.createAlert(alerts, nextAlertId.value, "Zagrożenie w rejonie wschodnim", "Odnotowano aktywność wojskową na wschód od miasta. Zachować ostrożność.", #threat, #critical, "Rejon Wschodni, 52.23N 21.01E", "Wywiad wojskowy", samplePrincipal1);
  nextAlertId.value := nextAlertId.value + 1;
  let _a1 = AlertLib.createAlert(alerts, nextAlertId.value, "Przerwa w dostawie wody", "Wodociągi uszkodzone w strefie A. Dystrybucja wody pitnej przy punktach pomocy.", #water, #high, "Strefa A, Centrum", "Zarząd Infrastruktury", samplePrincipal1);
  nextAlertId.value := nextAlertId.value + 1;
  let _a2 = AlertLib.createAlert(alerts, nextAlertId.value, "Niedobory żywnościowe - sektor 3", "Magazyny żywnościowe na wyczerpaniu. Potrzebne dostawy w ciągu 48h.", #food, #high, "Sektor 3, Dzielnica Północna", "Agencja Zarządzania Kryzysowego", samplePrincipal2);
  nextAlertId.value := nextAlertId.value + 1;

  // Seed: 4 aid points
  let _ap0 = AlertLib.createAidPoint(aidPoints, nextAidPointId.value, #food, "500 porcji dziennie", 52.2297, 21.0122, "Tel: +48 600 100 200", samplePrincipal1);
  nextAidPointId.value := nextAidPointId.value + 1;
  let _ap1 = AlertLib.createAidPoint(aidPoints, nextAidPointId.value, #food, "300 porcji dziennie", 52.2450, 20.9897, "Tel: +48 600 100 201", samplePrincipal1);
  nextAidPointId.value := nextAidPointId.value + 1;
  let _ap2 = AlertLib.createAidPoint(aidPoints, nextAidPointId.value, #water, "2000 litrów dziennie", 52.2180, 21.0300, "Tel: +48 600 100 202", samplePrincipal2);
  nextAidPointId.value := nextAidPointId.value + 1;
  let _ap3 = AlertLib.createAidPoint(aidPoints, nextAidPointId.value, #shelter, "Pojemność: 150 osób", 52.2350, 21.0050, "Tel: +48 600 100 203", samplePrincipal2);
  nextAidPointId.value := nextAidPointId.value + 1;

  // Seed: 3 default channels
  let _ch0 = MsgLib.createChannel(channels, nextChannelId.value, "Ogólny / General", "Ogólna komunikacja kryzysowa", #public_, samplePrincipal1);
  nextChannelId.value := nextChannelId.value + 1;
  let _ch1 = MsgLib.createChannel(channels, nextChannelId.value, "Logistyka / Logistics", "Koordynacja dostaw i transportu", #public_, samplePrincipal1);
  nextChannelId.value := nextChannelId.value + 1;
  let _ch2 = MsgLib.createChannel(channels, nextChannelId.value, "Wsparcie Medyczne / Medical Support", "Pomoc medyczna i pierwsza pomoc", #public_, samplePrincipal1);
  nextChannelId.value := nextChannelId.value + 1;

  // Seed: messages for Ogólny channel (id=0)
  let _m0 = MsgLib.sendMessage(messages, nextMessageId.value, 0, samplePrincipal1, "Sytuacja na wschodzie stabilna, ale wymagamy stałego monitorowania. Proszę o regularne raporty.");
  nextMessageId.value := nextMessageId.value + 1;
  let _m1 = MsgLib.sendMessage(messages, nextMessageId.value, 0, samplePrincipal2, "Potwierdzam – patrole w sektorze 4 bez incydentów. Koordynacja z jednostkami lokalnymi trwa.");
  nextMessageId.value := nextMessageId.value + 1;
  let _m2 = MsgLib.sendMessage(messages, nextMessageId.value, 0, samplePrincipal1, "Prośba do wszystkich koordynatorów: zameldujcie się do godziny 18:00 z raportem dobowym.");
  nextMessageId.value := nextMessageId.value + 1;
  let _m3 = MsgLib.sendMessage(messages, nextMessageId.value, 0, samplePrincipal2, "Ewakuacja cywilów ze strefy B zakończona. Wszyscy bezpieczni, zakwaterowani w centrum pomocowym.");
  nextMessageId.value := nextMessageId.value + 1;

  // Seed: messages for Logistyka channel (id=1)
  let _m4 = MsgLib.sendMessage(messages, nextMessageId.value, 1, samplePrincipal1, "Transport konwoju żywnościowego zaplanowany na jutro o 06:00. Trasa: magazyn centralny → sektor 3 → sektor 7.");
  nextMessageId.value := nextMessageId.value + 1;
  let _m5 = MsgLib.sendMessage(messages, nextMessageId.value, 1, samplePrincipal2, "Zapasy wody w sektorze 5 krytycznie niskie. Potrzebuję potwierdzenia dostawy zbiorników do końca dnia.");
  nextMessageId.value := nextMessageId.value + 1;
  let _m6 = MsgLib.sendMessage(messages, nextMessageId.value, 1, samplePrincipal1, "Dostawa potwierdzona. Trzy cysterny po 5000 litrów wyjeżdżają z bazy o 14:00.");
  nextMessageId.value := nextMessageId.value + 1;
  let _m7 = MsgLib.sendMessage(messages, nextMessageId.value, 1, samplePrincipal2, "Magazyn w dzielnicy północnej przyjął 800 kg artykułów spożywczych. Inwentaryzacja w toku, raport jutro rano.");
  nextMessageId.value := nextMessageId.value + 1;

  // Seed: messages for Wsparcie Medyczne channel (id=2)
  let _m8 = MsgLib.sendMessage(messages, nextMessageId.value, 2, samplePrincipal1, "Punkt medyczny przy ul. Szpitalnej przyjął 34 osoby. Potrzebujemy dodatkowych bandaży i środków dezynfekcji.");
  nextMessageId.value := nextMessageId.value + 1;
  let _m9 = MsgLib.sendMessage(messages, nextMessageId.value, 2, samplePrincipal2, "Ekipa ratownicza wysłana z zaopatrzeniem. Dotrą do punktu za ok. 45 minut.");
  nextMessageId.value := nextMessageId.value + 1;
  let _m10 = MsgLib.sendMessage(messages, nextMessageId.value, 2, samplePrincipal1, "Uwaga: u kilku poszkodowanych objawy hipotermii. Pilnie potrzebne koce termiczne i ciepłe napoje.");
  nextMessageId.value := nextMessageId.value + 1;
  let _m11 = MsgLib.sendMessage(messages, nextMessageId.value, 2, samplePrincipal2, "Karetka dotarła na miejsce. Dwoje pacjentów przetransportowanych do szpitala polowego. Stan stabilny.");
  nextMessageId.value := nextMessageId.value + 1;

  // Seed: direct messages between sample principals
  let _dm0 = DMLib.addDirectMessage(directMessages, nextDirectMessageId, samplePrincipal1, samplePrincipal2, "Czy możesz mi podesłać raport z sektora 2? Potrzebuję danych do koordynacji ewakuacji.");
  let _dm1 = DMLib.addDirectMessage(directMessages, nextDirectMessageId, samplePrincipal2, samplePrincipal1, "Oczywiście, raport jest gotowy. Wysyłam teraz – 47 rodzin wymaga pomocy, priorytety: osoby starsze i dzieci.");
  let _dm2 = DMLib.addDirectMessage(directMessages, nextDirectMessageId, samplePrincipal1, samplePrincipal2, "Dziękuję. Organizuję transport na jutro o 08:00. Czy możesz koordynować ze swoją stroną?");

  // Seed: 2 sample resources
  let _r0 = ResLib.createResource(resources, nextResourceId.value, #food, "200 kg mąki, 100 konserw", "Magazyn Centralny, ul. Prosta 1", "Oferuję zapasy żywnościowe dla 50 rodzin", #offer, samplePrincipal1, 0);
  nextResourceId.value := nextResourceId.value + 1;
  let _r1 = ResLib.createResource(resources, nextResourceId.value, #water, "500 litrów wody pitnej", "Osiedle Słoneczne, Blok 12", "Pilnie potrzebna woda pitna dla mieszkańców", #request, samplePrincipal2, 0);
  nextResourceId.value := nextResourceId.value + 1;

  // Seed: 2 sample info posts
  let _p0 = InfoLib.createInfoPost(posts, nextPostId.value, "Oficjalny komunikat rządowy o stanie gotowości", "Rząd ogłosił stan podwyższonej gotowości w 5 województwach wschodnich. Zalecana ewakuacja stref przygranicznych.", "Rządowe Centrum Bezpieczeństwa", samplePrincipal1);
  nextPostId.value := nextPostId.value + 1;
  // Mark first post as verified
  _p0.status := #verified;
  _p0.aiTrustScore := 95;
  let _p1 = InfoLib.createInfoPost(posts, nextPostId.value, "Niepotwierdzony raport o ruchu wojsk", "Niezweryfikowane doniesienia o przemieszczaniu się kolumn wojskowych w kierunku zachodnim.", "Źródło anonimowe", samplePrincipal2);
  nextPostId.value := nextPostId.value + 1;

  // --- Mixin composition ---
  include UsersApi(users, flags, nextFlagId, nextRepEntryId, endorsements, verifiedApplications, anomalyReports, nextEndorsementId, nextApplicationId, nextAnomalyId);
  include AlertsApi(alerts, aidPoints, users, nextAlertId, nextAidPointId);
  include MessagingApi(channels, messages, nextChannelId, nextMessageId);
  include ResourcesApi(resources, users, nextResourceId);
  include ResourceResponsesApi(resources, resourceResponses, users, alerts, nextResponseId, nextAlertId);
  include InfoPostsApi(posts, users, nextPostId, nextRepEntryId);
  include DirectMessagingApi(directMessages, nextDirectMessageId);
};
