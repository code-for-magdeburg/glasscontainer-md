import { TestBed } from '@angular/core/testing';
import { containers } from '../../shared/containers';
import { List } from './list';

describe('List', () => {
  it('should list every container', async () => {
    const fixture = TestBed.createComponent(List);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('li').length).toBe(containers.length);
    expect(compiled.textContent).toContain(`Container-Anzahl: ${containers.length}`);
  });
});
