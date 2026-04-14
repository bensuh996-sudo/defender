import List "mo:core/List";
import Principal "mo:core/Principal";
import UserTypes "types/users";
import AlertTypes "types/alerts";
import MsgTypes "types/messaging";
import ResTypes "types/resources";
import InfoTypes "types/infoposts";
import DMTypes "types/direct-messaging";
import AlertLib "lib/alerts";
import MsgLib "lib/messaging";
import ResLib "lib/resources";
import InfoLib "lib/infoposts";
import UsersApi "mixins/users-api";
import AlertsApi "mixins/alerts-api";
import MessagingApi "mixins/messaging-api";
import ResourcesApi "mixins/resources-api";
import ResourceResponsesApi "mixins/resource-responses-api";
import InfoPostsApi "mixins/infoposts-api";
import DirectMessagingApi "mixins/direct-messaging-api";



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
  include UsersApi(users);
  include AlertsApi(alerts, aidPoints, users, nextAlertId, nextAidPointId);
  include MessagingApi(channels, messages, nextChannelId, nextMessageId);
  include ResourcesApi(resources, users, nextResourceId);
  include ResourceResponsesApi(resources, resourceResponses, users, alerts, nextResponseId, nextAlertId);
  include InfoPostsApi(posts, users, nextPostId);
  include DirectMessagingApi(directMessages, nextDirectMessageId);
};
