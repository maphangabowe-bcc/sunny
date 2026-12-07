class HapticEngine {
  private enabled = true;

  public setEnabled(next: boolean) {
    this.enabled = next;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private vibrate(pattern: number | number[]) {
    if (!this.enabled || typeof navigator === 'undefined') return;
    if (typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore vibration failures on unsupported devices
      }
    }
  }

  public tapCatch() {
    this.vibrate(10);
  }

  public tapBonus() {
    this.vibrate([14, 24, 18]);
  }

  public tapHurt() {
    this.vibrate([45, 25, 45]);
  }
}

export const haptics = new HapticEngine();
