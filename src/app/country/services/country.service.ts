import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { map, Observable, catchError, throwError } from 'rxjs';
import { Country } from '../interfaces/country.interface';
import { CounterMapper } from '../mappers/country.mapper';

const API_URL = 'https://restcountries.com/v3.1'



@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient)


  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLocaleLowerCase();
    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`).pipe(
      map((resp) => CounterMapper.mapRestCountryArrayToCountryArray(resp)),
      catchError(error => {
        console.log('Error fetching', error);
        return throwError(() => new Error(`No se pudo obtener paises con ese query ${query}`))

      })
    )
  }
  searchByCountry(query: string) {
    const url = `${API_URL}/name/${query}`;

    query = query.toLocaleLowerCase();
    return this.http.get<RESTCountry[]>(url).pipe(
      map((resp) => CounterMapper.mapRestCountryArrayToCountryArray(resp)),
      catchError(error => {
        console.log('Error fetching', error);
        return throwError(() => new Error(`No se pudo obtener paises con ese query ${query}`))

      })
    )
  }

   searchCountryByAlphaCode(code: string) {
    const url = `${API_URL}/alpha/${code}`;

    return this.http.get<RESTCountry[]>(url).pipe(
      map((resp) => CounterMapper.mapRestCountryArrayToCountryArray(resp)),
      map(countries=>countries.at(0)),
      catchError(error => {
        console.log('Error fetching', error);
        return throwError(() => new Error(`No se pudo obtener paises con ese query ${code}`))

      })
    )
  }
}
