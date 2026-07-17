import { ComponentFixture, TestBed } from '@angular/core/testing';
import authgear from '@authgear/web';

import { HomeComponent } from './home.component';
import { UserService } from '../services/user.service';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
    }).compileComponents();
  });

  it('should create', () => {
    fixture = TestBed.createComponent(HomeComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows the Login button when logged out', () => {
    fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Login');
    expect(text).not.toContain('Logout');
  });

  it('shows user info and a Logout button when logged in', async () => {
    vi.spyOn(authgear, 'fetchUserInfo').mockResolvedValue({
      sub: 'user-123',
    } as Awaited<ReturnType<typeof authgear.fetchUserInfo>>);
    TestBed.inject(UserService).isLoggedIn.set(true);

    fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Logout');
    expect(text).toContain('user-123');
    expect(text).not.toContain('>Login<');
  });
});
