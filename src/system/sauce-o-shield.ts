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

  private readonly handleSelectStart = (e: Event) => {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
  };

  private readonly handleDragStart = (e: DragEvent) => {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
  };

  private readonly handleKeyDown = (e: KeyboardEvent) => {
    const k = e.key.toLowerCase();
    const editable = isEditableTarget(e.target);

    if (
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(k)) ||
      (e.ctrlKey && !editable && ['u', 's', 'c', 'x'].includes(k))
    ) {
      e.preventDefault();
    }
  };

  activate(): SauceOShieldStatus {
    if (this.active || typeof document === 'undefined') {
      return this.getStatus();
    }

    document.addEventListener('contextmenu', this.handleContextMenu);
    document.addEventListener('selectstart', this.handleSelectStart);
    document.addEventListener('dragstart', this.handleDragStart);
    document.addEventListener('keydown', this.handleKeyDown);

    this.active = true;
    this.activatedAt = new Date().toISOString();

    console.log(
      '%c👑 SAUCE.O KINGDOMS - Original Game. Shield ON. No Copying.',
      'color:red;font-size:20px;font-weight:bold',
    );

    return this.getStatus();
  }

  deactivate(): SauceOShieldStatus {
    if (!this.active || typeof document === 'undefined') {
      return this.getStatus();
    }

    document.removeEventListener('contextmenu', this.handleContextMenu);
    document.removeEventListener('selectstart', this.handleSelectStart);
    document.removeEventListener('dragstart', this.handleDragStart);
    document.removeEventListener('keydown', this.handleKeyDown);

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
