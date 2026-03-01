from sgp4.api import Satrec, jday, WGS72
from datetime import datetime
from datetime import timedelta
import numpy as np
import math

R_EARTH = 6378.137  # km
F = 1 / 298.257223563  # flattening
E2 = F * (2 - F)

def gmst(jd):
    T = (jd - 2451545.0) / 36525.0
    gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) \
           + 0.000387933 * T**2 - T**3 / 38710000.0
    return math.radians(gmst % 360)

def eci_to_ecef(r_eci, jd):
    theta = gmst(jd)
    
    cos_t = math.cos(theta)
    sin_t = math.sin(theta)

    x = r_eci[0] * cos_t + r_eci[1] * sin_t
    y = -r_eci[0] * sin_t + r_eci[1] * cos_t
    z = r_eci[2]

    return np.array([x, y, z])

def ecef_to_latlonalt(r_ecef):
    x, y, z = r_ecef

    lon = math.atan2(y, x)

    r = math.sqrt(x**2 + y**2)

    lat = math.atan2(z, r * (1 - E2))

    for _ in range(5):
        N = R_EARTH / math.sqrt(1 - E2 * math.sin(lat)**2)
        alt = r / math.cos(lat) - N
        lat = math.atan2(z, r * (1 - E2 * (N / (N + alt))))

    N = R_EARTH / math.sqrt(1 - E2 * math.sin(lat)**2)
    alt = r / math.cos(lat) - N

    return math.degrees(lat), math.degrees(lon), alt

def propagate(tle1, tle2):
    sat = Satrec.twoline2rv(tle1, tle2)
    #sat = Satrec.twoline2rv("1 25544U 98067A   24036.54791667  .00016717  00000+0  10270-3 0  9990",
    #                    "2 25544  51.6402 231.4821 0004876  85.7210 274.4191 15.50094752376554")
    now = datetime.utcnow()
    jd, fr = jday(now.year, now.month, now.day,now.hour, now.minute, now.second)
    e, p, v = sat.sgp4(jd, fr)

    if e != 0:
        print("SGP4 Error:", e)
        return None

    r_ecef = eci_to_ecef(p, jd + fr)
    lat, lon, alt = ecef_to_latlonalt(r_ecef)

    return p

    #return [lat, lon, 2 + alt/6371]


def generate_orbit_points(tle1, tle2, minutes_ahead=90, step_seconds=60):
    sat = Satrec.twoline2rv(tle1.strip(), tle2.strip())
    now = datetime.utcnow()
    points = []

    for i in range(0, minutes_ahead * 60, step_seconds):
        t = now + timedelta(seconds=i)
        jd, fr = jday(t.year, t.month, t.day,
        t.hour, t.minute, t.second)

        error, r, _ = sat.sgp4(jd, fr)
        if error == 0:
            points.append(r)

    return points

def generate_bstar(tle1, tle2):
    sat = Satrec.twoline2rv(tle1, tle2, WGS72)
    b_star = sat.bstar
    return round(b_star,8)
