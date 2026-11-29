// תקשורת בין הלפטופ לטלפונים.
// רגיל: דרך Ably (ספריית v3, global AblyPubSub).
// ?demo: בלי Ably — BroadcastChannel בין לשוניות באותו דפדפן (לבדיקה על מחשב אחד).

window.FairComm = function (opts) {
  const CFG = window.FAIR_CONFIG || {};
  const onMessage = opts.onMessage || function () {};
  const onState = opts.onState || function () {};
  let publish = function () {};

  if (opts.demo) {
    if (!("BroadcastChannel" in window)) { onState("failed"); return { publish }; }
    const bc = new BroadcastChannel("fair-striker-demo");
    bc.onmessage = (e) => { if (e.data && e.data.name) onMessage(e.data); };
    publish = (name, data) => bc.postMessage({ name, data });
    setTimeout(() => onState("connected"), 50);
    return { publish, demo: true };
  }

  const key = opts.key || CFG.ABLY_KEY;
  if (!key || key.indexOf("PASTE_") === 0) {
    setTimeout(() => onState("nokey"), 0);
    return { publish };
  }
  if (!window.AblyPubSub) {
    setTimeout(() => onState("nolib"), 0);
    return { publish };
  }

  let client, channel;
  try {
    client = window.AblyPubSub.createClient({ key, clientId: opts.clientId });
    channel = client.channels.get(CFG.CHANNEL || "exhibit:striker");
  } catch (err) {
    console.error(err);
    setTimeout(() => onState("failed"), 0);
    return { publish };
  }

  client.connection.on((change) => {
    const st = (change && change.current) || client.connection.state;
    onState(st, change && change.reason);
  });
  onState(client.connection.state || "connecting");

  Promise.resolve(channel.subscribe((m) => onMessage({ name: m.name, data: m.data })))
    .catch((err) => { console.error(err); onState("failed", err); });

  publish = (name, data) =>
    Promise.resolve(channel.publish(name, data)).catch((err) => {
      console.error("publish failed", err);
    });

  return { publish, client };
};

// מזהה קבוע לטלפון (Ably סופר משתמש אחד לכל מזהה בחודש)
window.fairClientId = function (prefix) {
  const k = "fair-striker-id";
  let id = null;
  try { id = localStorage.getItem(k); } catch (e) {}
  if (!id) {
    id = prefix + "-" + Math.random().toString(36).slice(2, 10);
    try { localStorage.setItem(k, id); } catch (e) {}
  }
  return id;
};
