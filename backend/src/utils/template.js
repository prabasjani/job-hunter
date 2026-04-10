const renderTemplate = (content, payload) =>
  Object.entries(payload).reduce((acc, [k, v]) => acc.replaceAll(`{{${k}}}`, v ?? ""), content || "");

module.exports = { renderTemplate };
