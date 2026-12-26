export interface SauceOShieldStatus {
  active: boolean;
  activatedAt?: string;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

class SauceOShieldSystem {
  private active = false;
  private activatedAt?: string;

  private readonly handleContextMenu = (e: MouseEvent) => {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
  };

  private readonly handleKeyDown = (e: KeyboardEvent) => {
    const key = e.key.toLowerCase();
    if (
      e.key === 'F12' ||
      (e.ctrlKey && !isEditableTarget(e.target) && ['u', 's', 'c'].includes(key))
    ) {
      e.preventDefault();
    }
  };

  private readonly handleSelectStart = (e: Event) => {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
  };

  activate(): SauceOShieldStatus {
    if (this.active || typeof document === 'undefined') {
      return this.getStatus();
    }

    document.addEventListener('contextmenu', this.handleContextMenu);
    document.addEventListener('keydown', this.handleKeyDown);
    document.addEventListener('selectstart', this.handleSelectStart);

    this.active = true;
    this.activatedAt = new Date().toISOString();

    console.log(
      '%c👑 SAUCE.O KINGDOMS - Original Game. No Copying.',
      'color:red;font-size:20px',
    );

    return this.getStatus();
  }

  deactivate(): SauceOShieldStatus {
    if (!this.active || typeof document === 'undefined') {
      return this.getStatus();
    }

    document.removeEventListener('contextmenu', this.handleContextMenu);
    document.removeEventListener('keydown', this.handleKeyDown);
    document.removeEventListener('selectstart', this.handleSelectStart);

    this.active = false;
    return this.getStatus();
  }

  getStatus(): SauceOShieldStatus {
    return {
      active: this.active,
      activatedAt: this.activatedAt,
    };
  }
}

export const SauceOShield = new SauceOShieldSystem();
