(function sleepwell() {
  if (!Spicetify?.Topbar || !Spicetify?.PopupModal) {
    return setTimeout(sleepwell, 300);
  }
  let timer;

  new Spicetify.Topbar.Button("Sleepwell", "clock", () => {
    const box = document.createElement("input");
    box.type = "number";
    box.placeholder = "Minutes, then Enter";
    box.onkeydown = (e) => {
      const minutes = Number(box.value);
      if (e.key !== "Enter" || minutes <= 0) return;
      clearTimeout(timer);
      timer = setTimeout(() => Spicetify.Player.pause(), minutes * 60000);
      Spicetify.PopupModal.hide();
      Spicetify.showNotification(`Pausing in ${minutes} min`);
    };
    Spicetify.PopupModal.display({ title: "Sleepwell", content: box });
  });
})();
