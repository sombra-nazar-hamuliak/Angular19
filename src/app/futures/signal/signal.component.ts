import {
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  OnInit,
  resource,
  ResourceRef,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user/user.service';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs/internal/Observable';

interface User {
  id: string;
  name: string;
}

@Component({
  selector: 'app-signal',
  imports: [FormsModule],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.scss',
})
export class SignalComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  public title = signal<string>('');
  // public users = signal<User[]>([]);

  public userService = inject(UserService);

  // title2 = effect((): void => {
  //   console.log('Title changed:', this.title());
  // });

  usersTotal = computed(() => this.users().length);

  public users = toSignal(this.userService.getUsers(), {
    initialValue: [],
  });

  usersResource: ResourceRef<Observable<User[]> | undefined> = resource({
    loader: async () => this.userService.getUsers(),
  });

  ngOnInit(): void {
    // const usersResource = resource({
    //   loader: () => this.userService.getUsers(),
    // });
    // this.userService
    //   .getUsers()
    //   .pipe(takeUntilDestroyed(this.destroyRef))
    //   .subscribe((users: User[]) => {
    //     this.users.set(users);
    //   });
    // setTimeout(() => {
    //   this.users.set([
    //     { id: '1', name: 'Alice' },
    //     { id: '2', name: 'Bob' },
    //     { id: '3', name: 'Charlie' },
    //   ]);
    // }, 2000);
  }

  public onChangeTitle(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.title.set(input.value);
  }
}
