// Enable delivery after verifying the production placement for this game.
window.KoyoTapGameInventory = Object.freeze({
  enabled: false,
  games: ['inbox-judge'],
  experiment: 'inbox-result-v1',
  treatmentPercent: 50,
  cooldownSeconds: 120,
  adGeneration: { enabled: false },
  playgama: {
    enabled: true,
    clid: 'p_ea9891ec-6c6a-4058-9c32-9f93b3d618f3',
    interstitial: true,
    rewarded: false
  }
});
