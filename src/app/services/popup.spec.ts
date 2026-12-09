import { TestBed } from '@angular/core/testing';
import { PopupService } from './popup';

describe('PopupService', () => {
  it('should show the street as plain text', () => {
    const service = TestBed.inject(PopupService);
    const popup = service.makeRecyclingPopup({ street: '<img src=x onerror=alert(1)>' });
    expect(popup.textContent).toContain('<img src=x onerror=alert(1)>');
    expect(popup.querySelector('img')).toBeNull();
  });
});
