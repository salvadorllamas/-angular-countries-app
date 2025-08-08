import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';

@Component({
  selector: 'app-country-page',
  standalone: true,
  imports: [],
  templateUrl: './country-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryPageComponent {
  private route = inject(ActivatedRoute);
  private countryService = inject(CountryService);

  isLoading = signal(false);
  isError = signal<string | null>(null);
  country = signal<Country | null>(null);

  constructor() {
    const code = this.route.snapshot.params['code'];
    this.loadCountry(code);
  }

  private loadCountry(code: string) {
    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchCountryByAlphaCode(code).subscribe({
      next: (country) => {
        this.isLoading.set(false);
        this.country.set(country ?? null);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.country.set(null);
        this.isError.set(`Error: ${err}`);
      },
    });
  }
}
