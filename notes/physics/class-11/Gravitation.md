# Gravitation

## School Level Notes + Derivations

### 1. Newton's Universal Law of Gravitation
Every body in the universe attracts every other body with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between their centres:

::: info Key Formula — Universal Law of Gravitation
$$F = G\frac{m_1 m_2}{r^2}, \qquad \vec{F}_{12} = -G\frac{m_1 m_2}{r^2}\hat{r}_{12}$$
where $G = 6.67 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$ is the Universal Gravitational Constant (dimensions: $[M^{-1}L^3T^{-2}]$).
:::

- **Properties of Gravitational Force:** Always attractive, conservative, central (acts along the line joining the centres), independent of the intervening medium, and obeys Newton's third law ($\vec{F}_{12} = -\vec{F}_{21}$).
- **Principle of Superposition:** The net gravitational force on a particle due to multiple masses is the **vector sum** of individual forces: $\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n$.

---

### 2. Kepler's Laws of Planetary Motion
1. **First Law (Law of Orbits):** Every planet moves around the Sun in an **elliptical orbit** with the Sun situated at one of the two foci.
2. **Second Law (Law of Areas):** The line joining the planet to the Sun sweeps out **equal areas in equal intervals of time**:
   $$\frac{dA}{dt} = \frac{L}{2m} = \text{constant}$$
   *(Direct consequence of **conservation of angular momentum**, since gravitational force is central and exerts zero torque.)*
3. **Third Law (Law of Periods):** The square of the time period of revolution ($T$) of a planet is directly proportional to the cube of the **semi-major axis** ($a$) of its elliptical orbit:
   $$T^2 \propto a^3 \quad \left(\text{for circular orbit: } T^2 = \frac{4\pi^2}{GM}r^3\right)$$

![Elliptical planetary orbit illustrating Kepler's first and second laws](../../../public/images/gravitation/kepler-elliptical-orbit.png)
*Figure 1: Elliptical orbit with the Sun at one focus $F_1$, showing equal swept areas $A_1 = A_2$ in equal time intervals—the planet moves fastest at perihelion (closest) and slowest at aphelion (farthest).*

---

### 3. Acceleration Due to Gravity ($g$) & Its Variations
At the surface of the Earth (mass $M$, radius $R$):
$$g = \frac{GM}{R^2} \approx 9.8\text{ m/s}^2$$

1. **Variation with Altitude ($h$ above surface):**
   $$g_h = \frac{GM}{(R + h)^2} = \frac{g}{\left(1 + \frac{h}{R}\right)^2}$$
   For small heights ($h \ll R$):
   $$g_h \approx g\left(1 - \frac{2h}{R}\right)$$

2. **Variation with Depth ($d$ below surface):** *(Assuming uniform Earth density $\rho$)*
   $$g_d = g\left(1 - \frac{d}{R}\right)$$
   At the centre of the Earth ($d = R$), $g_{\text{centre}} = 0$.

3. **Variation with Latitude ($\lambda$) Due to Earth's Rotation ($\omega$):**
   $$g' = g - R\omega^2\cos^2\lambda$$
   - At the **poles** ($\lambda = 90^\circ$): $g' = g$ (maximum, unaffected by rotation).
   - At the **equator** ($\lambda = 0^\circ$): $g' = g - R\omega^2$ (minimum).

![Graph showing variation of acceleration due to gravity g with distance r from Earth's centre](../../../public/images/gravitation/g-variation-graph.png)
*Figure 2: Acceleration due to gravity $g$ vs. distance $r$ from the Earth's centre—rising linearly inside ($g \propto r$ for $r \le R$) and falling off as an inverse square outside ($g \propto 1/r^2$ for $r \ge R$).*

---

### 4. Gravitational Field, Potential & Potential Energy
- **Gravitational Field Intensity ($\vec{E}$ or $\vec{I}$):** Force experienced per unit test mass placed at a point:
  $$\vec{E} = \frac{\vec{F}}{m} = -\frac{GM}{r^2}\hat{r} \qquad \left(\text{SI unit: N/kg or m/s}^2\right)$$
- **Gravitational Potential ($V$):** Work done by an external agent per unit mass in bringing a test mass slowly from infinity to a point $r$:
  $$V = -\frac{GM}{r} \qquad \left(\text{Scalar, SI unit: J/kg}\right)$$
- **Gravitational Potential Energy ($U$):** Work stored in a system of two masses $M$ and $m$ separated by $r$ (taking $U = 0$ at $r = \infty$):
  $$U = -\frac{GMm}{r}$$
  - For a mass $m$ lifted by a height $h$ above Earth's surface:
    $$\Delta U = U_f - U_i = -\frac{GMm}{R + h} - \left(-\frac{GMm}{R}\right) = \frac{mgh}{1 + \frac{h}{R}} \approx mgh \quad (h \ll R)$$

---

### 5. Escape Speed ($v_e$)
The **minimum speed** with which a body must be projected from the surface of a planet so that it escapes the planet's gravitational pull permanently (reaching $r = \infty$ with zero speed):

::: info Key Formula — Escape Speed
$$v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR}$$
*(Independent of the mass of the projected body and the angle of projection. For Earth, $v_e \approx 11.2\text{ km/s}$.)*
:::

---

### 6. Satellites: Orbital Speed, Time Period & Total Energy
For a satellite of mass $m$ orbiting a planet (mass $M$, radius $R$) in a circular orbit of radius $r = R + h$:

- **Orbital Speed ($v_o$):**
  $$v_o = \sqrt{\frac{GM}{r}} = \sqrt{\frac{GM}{R + h}} \qquad \left(\text{for } h \ll R:\ v_o = \sqrt{gR} \approx 7.9\text{ km/s}\right)$$
  - Relation with escape speed: **$v_e = \sqrt{2}\,v_o$**.
- **Time Period ($T$):**
  $$T = \frac{2\pi r}{v_o} = 2\pi\sqrt{\frac{r^3}{GM}} \qquad \left(\text{near surface: } T = 2\pi\sqrt{\frac{R}{g}} \approx 84.6\text{ min}\right)$$
- **Energy of an Orbiting Satellite:**
  - Kinetic Energy: $K = +\frac{GMm}{2r}$
  - Potential Energy: $U = -\frac{GMm}{r}$
  - Total Mechanical Energy: $E = K + U = -\frac{GMm}{2r}$
  - **Binding Energy:** $BE = -E = +\frac{GMm}{2r}$ (minimum energy needed to unbind the satellite to $\infty$).

---

## Short Notes

::: tip Core Formula Sheet
- **Newton's Law of Gravitation:** $F = \frac{Gm_1 m_2}{r^2}$ ($G = 6.67 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$).
- **Kepler's Laws:**
  - 2nd Law (Areal Velocity): $\frac{dA}{dt} = \frac{L}{2m} = \text{const.}$ (conservation of angular momentum).
  - 3rd Law: $T^2 = \frac{4\pi^2}{GM}a^3 \implies T^2 \propto a^3$.
- **Acceleration due to Gravity ($g = \frac{GM}{R^2}$):**
  - Altitude $h$: $g_h = \frac{g}{\left(1 + \frac{h}{R}\right)^2} \approx g\left(1 - \frac{2h}{R}\right)$ for $h \ll R$.
  - Depth $d$: $g_d = g\left(1 - \frac{d}{R}\right)$ (exact for uniform density).
  - Latitude $\lambda$: $g' = g - R\omega^2\cos^2\lambda$.
- **Field, Potential & Potential Energy:**
  - Field: $E = -\frac{GM}{r^2}$ (SI: $\text{N/kg}$).
  - Potential: $V = -\frac{GM}{r}$ (SI: $\text{J/kg}$).
  - Potential Energy: $U = -\frac{GMm}{r}$; $\quad \Delta U = \frac{mgh}{1 + h/R}$ from surface to height $h$.
- **Escape & Orbital Speeds:**
  - Escape speed: $v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR}$ ($\approx 11.2\text{ km/s}$ on Earth).
  - Orbital speed: $v_o = \sqrt{\frac{GM}{r}}$ ($\approx 7.9\text{ km/s}$ near Earth's surface).
  - Ratio: $v_e = \sqrt{2}\,v_o$.
- **Satellite Time Period & Energy (orbit radius $r = R + h$):**
  - $T = 2\pi\sqrt{\frac{r^3}{GM}}$ ($\approx 84.6\text{ min}$ near Earth's surface).
  - $K = +\frac{GMm}{2r}$, $\quad U = -\frac{GMm}{r}$, $\quad E = -\frac{GMm}{2r}$, $\quad BE = +\frac{GMm}{2r}$.
:::

### Quick Reference — Field ($E$) & Potential ($V$) of Standard Bodies

| Body (Mass $M$, Radius $R$) | Inside ($r < R$) | On Surface ($r = R$) | Outside ($r > R$) |
| :--- | :--- | :--- | :--- |
| **Hollow Sphere (Thin Shell)** | $E = 0$, $\ V = -\frac{GM}{R}$ (const.) | $E = -\frac{GM}{R^2}$, $\ V = -\frac{GM}{R}$ | $E = -\frac{GM}{r^2}$, $\ V = -\frac{GM}{r}$ |
| **Solid Sphere (Uniform)** | $E = -\frac{GMr}{R^3}$, $\ V = -\frac{GM(3R^2 - r^2)}{2R^3}$ | $E = -\frac{GM}{R^2}$, $\ V = -\frac{GM}{R}$ | $E = -\frac{GM}{r^2}$, $\ V = -\frac{GM}{r}$ |
| **Thin Ring (along axis at $x$)** | At centre ($x=0$): $E = 0$, $\ V = -\frac{GM}{R}$ | — | $E = -\frac{GMx}{(R^2+x^2)^{3/2}}$, $\ V = -\frac{GM}{\sqrt{R^2+x^2}}$ |

* **Centre of Solid Sphere:** $V_{\text{centre}} = \frac{3}{2}V_{\text{surface}} = -\frac{3GM}{2R}$.
* **Max Field on Ring Axis:** Occurs at $x = \pm \frac{R}{\sqrt{2}}$.

::: warning High-Speed Shortcuts & Common Traps
- **Same $g$ at Altitude $h$ and Depth $d$ (for $h, d \ll R$):**
  $$g_h = g_d \implies 1 - \frac{2h}{R} = 1 - \frac{d}{R} \implies \mathbf{d = 2h}$$
- **Energy Ratio for Any Circular Orbit:**
  $$U = 2E = -2K \qquad \text{or} \qquad |U| : K : |E| = 2 : 1 : 1$$
- **Geostationary Satellite (Earth):** $T = 24\text{ h}$, height $h \approx 36,000\text{ km}$ ($r \approx 6.6R_E$), orbits west-to-east in the **equatorial plane**.
- **Escape Velocity Shortcut (Same Density $\rho$):** $v_e = \sqrt{\frac{2G(\frac{4}{3}\pi R^3\rho)}{R}} \propto R$.
- **Excess Speed at Infinity:** If projected with speed $v > v_e$ from Earth's surface, the speed at infinity is:
  $$v_\infty = \sqrt{v^2 - v_e^2}$$
- **Percentage Drop in $g$ at Small Altitude $h$:** $\frac{\Delta g}{g} \times 100\% \approx \frac{2h}{R} \times 100\%$.
:::

---

## Derivations One Shot

### 1. Variation of Acceleration Due to Gravity with Altitude ($h$)
Consider the Earth as a uniform sphere of mass $M$ and radius $R$. The acceleration due to gravity on its surface is:
$$g = \frac{GM}{R^2} \quad \text{--- (1)}$$

At a height $h$ above the Earth's surface (distance $R + h$ from the centre), the acceleration due to gravity is:
$$g_h = \frac{GM}{(R + h)^2} \quad \text{--- (2)}$$

Dividing (2) by (1):
$$\frac{g_h}{g} = \frac{R^2}{(R + h)^2} = \frac{1}{\left(1 + \frac{h}{R}\right)^2} = \left(1 + \frac{h}{R}\right)^{-2}$$

**Special Case ($h \ll R$):** Applying the binomial expansion $(1 + x)^n \approx 1 + nx$ and neglecting higher-order terms of $\frac{h}{R}$:
$$g_h \approx g\left(1 - \frac{2h}{R}\right)$$

---

### 2. Variation of Acceleration Due to Gravity with Depth ($d$)
Assume the Earth is a uniform sphere of density $\rho$, mass $M$, and radius $R$. Then $M = \frac{4}{3}\pi R^3 \rho$, so:
$$g = \frac{GM}{R^2} = \frac{G\left(\frac{4}{3}\pi R^3\rho\right)}{R^2} = \frac{4}{3}\pi G\rho R \quad \text{--- (1)}$$

At a depth $d$ below the surface, only the inner sphere of radius $(R - d)$ contributes to the net gravitational pull (the outer spherical shell exerts zero net force inside it). Its mass is $M' = \frac{4}{3}\pi(R - d)^3\rho$:
$$g_d = \frac{GM'}{(R - d)^2} = \frac{4}{3}\pi G\rho(R - d) \quad \text{--- (2)}$$

Dividing (2) by (1):
$$\frac{g_d}{g} = \frac{R - d}{R} = 1 - \frac{d}{R} \implies g_d = g\left(1 - \frac{d}{R}\right)$$

---

### 3. Gravitational Potential Energy ($U = -\frac{GMm}{r}$)
Consider a body of mass $m$ moved slowly (without acceleration) from infinity ($r_1 = \infty$) to a point at distance $r$ from the centre of a mass $M$ along a radial line.

Taking $\vec{F}_{\text{grav}} = -\frac{GMm}{x^2}\hat{r}$ and $U(\infty) = 0$:
$$U(r) - U(\infty) = -\int_{\infty}^{r} \vec{F}_{\text{grav}}\cdot d\vec{r} = -\int_{\infty}^{r} \left(-\frac{GMm}{x^2}\right)dx = GMm\left[-\frac{1}{x}\right]_{\infty}^{r} = -\frac{GMm}{r}$$
Thus:
$$U(r) = -\frac{GMm}{r}$$

---

### 4. Escape Speed ($v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR}$)
Consider a body of mass $m$ projected from the surface of a planet (mass $M$, radius $R$) with minimum escape speed $v_e$ so that it just reaches $r = \infty$ with final speed $v_f = 0$.

By conservation of mechanical energy ($K_i + U_i = K_f + U_f$):
$$\frac{1}{2}mv_e^2 + \left(-\frac{GMm}{R}\right) = 0 + 0$$
$$\frac{1}{2}mv_e^2 = \frac{GMm}{R} \implies v_e^2 = \frac{2GM}{R}$$
$$v_e = \sqrt{\frac{2GM}{R}}$$

Since $g = \frac{GM}{R^2} \implies GM = gR^2$, substituting gives:
$$v_e = \sqrt{\frac{2gR^2}{R}} = \sqrt{2gR}$$

---

### 5. Orbital Velocity ($v_o$), Time Period ($T$), and Total Energy ($E$) of a Satellite
For a satellite of mass $m$ orbiting a planet (mass $M$, radius $R$) in a circular orbit of radius $r = R + h$:

- **Orbital Velocity ($v_o$):** Gravitational force provides the required centripetal force:
  $$\frac{mv_o^2}{r} = \frac{GMm}{r^2} \implies v_o = \sqrt{\frac{GM}{r}}$$

- **Time Period ($T$):** Time to complete one full circumference $2\pi r$:
  $$T = \frac{2\pi r}{v_o} = 2\pi r\sqrt{\frac{r}{GM}} = 2\pi\sqrt{\frac{r^3}{GM}} \implies T^2 = \frac{4\pi^2}{GM}r^3$$

- **Total Mechanical Energy ($E$):**
  - Kinetic energy: $K = \frac{1}{2}mv_o^2 = \frac{1}{2}m\left(\frac{GM}{r}\right) = +\frac{GMm}{2r}$
  - Potential energy: $U = -\frac{GMm}{r}$
  - Total energy:
    $$E = K + U = \frac{GMm}{2r} - \frac{GMm}{r} = -\frac{GMm}{2r}$$

*(The negative sign confirms that the satellite is in a **bound system**.)*

---

### 6. Kepler's Second Law (From Conservation of Angular Momentum)
Let a planet of mass $m$ move around the Sun in an elliptical orbit. In a small time interval $dt$, its radius vector $\vec{r}$ sweeps out a triangular area $d\vec{A}$ with displacement $d\vec{r} = \vec{v}\,dt$:

$$d\vec{A} = \frac{1}{2}(\vec{r} \times d\vec{r}) = \frac{1}{2}(\vec{r} \times \vec{v}\,dt)$$

Dividing both sides by $dt$ and multiplying/dividing by $m$ (using $\vec{L} = \vec{r} \times m\vec{v}$):
$$\frac{d\vec{A}}{dt} = \frac{\vec{r} \times \vec{p}}{2m} = \frac{\vec{L}}{2m}$$

Since the gravitational force $\vec{F}$ is a **central force** (always directed along $\vec{r}$ toward the Sun), the torque about the Sun is:
$$\vec{\tau} = \vec{r} \times \vec{F} = \vec{0} \implies \frac{d\vec{L}}{dt} = \vec{0} \implies \vec{L} = \text{constant}$$

Therefore, the areal velocity $\frac{dA}{dt} = \frac{L}{2m} = \text{constant}$.

---

## NCERT Solutions

### In-Text Examples

- **Example 7.1 — Three Equal Masses in an Equilateral Triangle:** Three equal masses of $m\text{ kg}$ each are fixed at the vertices of an equilateral triangle $ABC$ of side $l$. What is the force acting on a mass $2m$ placed at the centroid $G$ of the triangle? What if the mass at vertex $A$ is doubled?
  - Distance from centroid $G$ to each vertex: $r = \frac{l}{\sqrt{3}}$.
  - *(a)* By symmetry, the three attractive forces of equal magnitude $F = \frac{G(m)(2m)}{(l/\sqrt{3})^2} = \frac{6Gm^2}{l^2}$ act at $120^\circ$ to each other. Their vector sum is **$\mathbf{0}$**.
  - *(b)* If the mass at $A$ is doubled ($2m$), the force toward $A$ becomes $2F = \frac{12Gm^2}{l^2}$. The forces from $B$ and $C$ (each $F$ at $120^\circ$) give a resultant $F$ directed opposite to $A$. Net force on $2m$: $2F - F = F = \mathbf{\frac{6Gm^2}{l^2}}$ directed **along $GA$**.

- **Example 7.2 — Potential Energy of a System of Four Particles:** Find the potential energy of a system of four particles, each of mass $m$, placed at the vertices of a square of side $l$. Also obtain the potential at the centre of the square.
  - Number of pairs $= \binom{4}{2} = 6$: four adjacent pairs (distance $l$) and two diagonal pairs (distance $l\sqrt{2}$).
  - Potential energy:
    $$U = -4\frac{Gm^2}{l} - 2\frac{Gm^2}{l\sqrt{2}} = -\frac{Gm^2}{l}(4 + \sqrt{2}) \approx \mathbf{-\frac{5.41Gm^2}{l}}$$
  - Distance of centre from each vertex: $r = \frac{l}{\sqrt{2}}$.
  - Potential at centre: $V = 4\left(-\frac{Gm}{l/\sqrt{2}}\right) = \mathbf{-\frac{4\sqrt{2}\,Gm}{l}}$.

- **Example 7.3 — Weight of a Body on a Planet:** What is the weight of a $1\text{ kg}$ mass on the surface of a planet whose mass is $\frac{1}{7}$ times the mass of Earth and radius is half that of Earth? ($g = 9.8\text{ m/s}^2$)
  - $g' = \frac{GM'}{R'^2} = \frac{G(M/7)}{(R/2)^2} = \frac{4}{7}\frac{GM}{R^2} = \frac{4}{7}g = \frac{4}{7}(9.8) = 5.6\text{ m/s}^2$.
  - Weight on the planet: $W' = mg' = 1 \times 5.6 = \mathbf{5.6\text{ N}}$.

- **Example 7.4 — Period of Mars Around the Sun (Kepler's 3rd Law):** The planet Mars has two moons, Phobos and Deimos. Phobos has a period $7\text{ hours } 39\text{ minutes}$ and an orbital radius $9.4 \times 10^3\text{ km}$. Calculate the mass of Mars.
  - Period: $T = 7(3600) + 39(60) = 27540\text{ s}$.
  - Using $T^2 = \frac{4\pi^2}{GM_m}R^3$:
    $$M_m = \frac{4\pi^2 R^3}{GT^2} = \frac{4(3.14)^2 (9.4\times 10^6)^3}{(6.67\times 10^{-11})(27540)^2} \approx \mathbf{6.48 \times 10^{23}\text{ kg}}$$

- **Example 7.5 — Earth–Sun Distance from Kepler's Law:** Given the ratio of the orbital radii of Earth and Mars around the Sun, verify that $T^2/R^3$ is constant ($1\text{ AU} = 1.496 \times 10^{11}\text{ m}$, $T_E = 365\text{ days}$).
  - For Earth: $K_S = \frac{T_E^2}{R_E^3} = \frac{(365 \times 86400)^2}{(1.496\times 10^{11})^3} \approx \mathbf{2.97 \times 10^{-19}\text{ s}^2/\text{m}^3}$.

- **Example 7.6 — Satellite Orbiting Just Above Earth's Surface:** A $400\text{ kg}$ satellite is in a circular orbit of radius $2R_E$ about the Earth. How much energy is required to transfer it to a circular orbit of radius $4R_E$? What are the changes in the kinetic and potential energies? ($R_E = 6.37 \times 10^6\text{ m}$, $g = 9.8\text{ m/s}^2$)
  - Initial total energy: $E_i = -\frac{GM_E m}{4R_E}$. Final total energy: $E_f = -\frac{GM_E m}{8R_E}$.
  - Energy required:
    $$\Delta E = E_f - E_i = \frac{GM_E m}{8R_E} = \frac{gR_E m}{8} = \frac{9.8 \times 6.37\times 10^6 \times 400}{8} \approx \mathbf{3.13 \times 10^9\text{ J}}$$
  - Change in kinetic energy: $\Delta K = -\Delta E \approx \mathbf{-3.13 \times 10^9\text{ J}}$.
  - Change in potential energy: $\Delta U = 2\Delta E \approx \mathbf{+6.25 \times 10^9\text{ J}}$.

---

### Back Exercise Questions

- **Q7.1 — Conceptual Questions on Gravitational Shielding & Tidal Forces:**
  - *(a)* Can you shield a body from gravitational influence by putting it inside a hollow sphere? **No** — gravitational force is independent of the intervening medium and cannot be shielded.
  - *(b)* Does an astronaut inside a small spaceship orbiting Earth detect gravity? **No** for absolute weightlessness inside the small cabin, though tidal forces could be detected if the spacecraft were extremely large.
  - *(c)* Which exerts greater gravitational force on Earth's oceans: Sun or Moon? The **Sun** exerts a stronger force ($\sim 177\times$ larger), but the **Moon** produces larger **tidal** effects because tidal force varies as $\frac{1}{r^3}$ and the Moon is much closer.

- **Q7.2 — Choose the Correct Alternative:**
  - *(a)* Acceleration due to gravity **decreases** with increasing altitude.
  - *(b)* Acceleration due to gravity **decreases** with increasing depth (uniform Earth).
  - *(c)* Acceleration due to gravity is independent of the **mass of the body**.
  - *(d)* The formula $-GMm\left(\frac{1}{r_2} - \frac{1}{r_1}\right)$ is **more** accurate than $mg(r_2 - r_1)$.

- **Q7.3 — Imaginary Planet:** Suppose there existed a planet that went around the Sun **twice as fast** as the Earth. What would be its orbital size compared to that of Earth?
  - $T_p = \frac{T_E}{2}$. By Kepler's 3rd Law ($T^2 \propto R^3$):
    $$\frac{R_p}{R_E} = \left(\frac{T_p}{T_E}\right)^{2/3} = \left(\frac{1}{2}\right)^{2/3} \approx \mathbf{0.63\text{ AU}}$$

- **Q7.4 — Moon of Jupiter (Io):** Io has an orbital period of $1.769\text{ days}$ and radius $4.22 \times 10^8\text{ m}$. Show that the mass of Jupiter is about one-thousandth that of the Sun.
  - $M_J = \frac{4\pi^2 R^3}{GT^2} = \frac{4\pi^2(4.22\times 10^8)^3}{(6.67\times 10^{-11})(1.769 \times 86400)^2} \approx 1.90 \times 10^{27}\text{ kg} \approx \mathbf{\frac{M_S}{1047} \approx 10^{-3}M_S}$.

- **Q7.5 — Stars in Our Galaxy:** Estimate the orbital period of a star $50,000\text{ light years}$ from the galactic centre ($M_{\text{gal}} = 2.5 \times 10^{11}M_\odot$, $M_\odot = 2 \times 10^{30}\text{ kg}$, $1\text{ ly} = 9.46 \times 10^{15}\text{ m}$).
  - $r = 5 \times 10^4 \times 9.46 \times 10^{15} = 4.73 \times 10^{20}\text{ m}$, $\quad M = 5 \times 10^{41}\text{ kg}$.
  - $T = 2\pi\sqrt{\frac{r^3}{GM}} \approx 1.12 \times 10^{16}\text{ s} \approx \mathbf{3.55 \times 10^8\text{ years}}$.

- **Q7.6 — Choose the Correct Alternative (Potential Energy & Escape Speed):**
  - *(a)* If zero of PE is at infinity, total energy of an orbiting satellite is **negative** of its **kinetic** energy.
  - *(b)* Energy required to launch an orbiting satellite out of Earth's gravitational influence is **less** than the energy required to project a stationary object at the same height out of Earth's influence.

- **Q7.7 — Factors Affecting Escape Speed:** Does the escape speed of a body from the Earth depend on:
  - *(a)* mass of the body? **No**.
  - *(b)* location from where it is projected? **Yes** (slightly, due to latitude/rotation and altitude).
  - *(c)* direction of projection? **No**.
  - *(d)* height of the location from where it is launched? **Yes** ($v_e = \sqrt{\frac{2GM}{R+h}}$ decreases with height).

- **Q7.8 — Comet in an Elliptical Orbit:** Does a comet have a constant:
  - *(a)* linear speed? **No**.
  - *(b)* angular speed? **No**.
  - *(c)* angular momentum? **Yes**.
  - *(d)* kinetic energy? **No**.
  - *(e)* potential energy? **No**.
  - *(f)* total energy? **Yes**.

- **Q7.9 — Symptoms of Space Sickness:** Which of the following is likely to afflict an astronaut in space?
  - Swollen feet: **No** (no gravity pulling blood down).
  - Swollen face: **Yes** (blood redistributes upward).
  - Headache: **Yes** (due to increased cranial blood flow).
  - Orientational problem: **Yes** (no "up" or "down" reference).

- **Q7.10 — Gravitational Field Inside a Spherical Shell:** Choose the correct option: The gravitational intensity at the centre of a hemispherical shell of uniform mass density has the direction indicated by the arrow **perpendicular to the flat circular base, pointing toward the curved dome** (arrow **$c$**).

- **Q7.11 — Gravitational Potential Inside a Thin Spherical Shell:** At any point inside a thin uniform spherical shell, the gravitational potential is **constant** and equals its surface value $V = -\frac{GM}{R}$, while gravitational field is **zero**.

- **Q7.12 — Rocket Fired Vertically from Earth:** A rocket is fired from the Earth toward the Sun. At what distance from Earth's centre is the gravitational force on the rocket zero? ($M_S = 2\times 10^{30}\text{ kg}$, $M_E = 6\times 10^{24}\text{ kg}$, orbital radius $r = 1.5\times 10^{11}\text{ m}$)
  - $\frac{GM_E}{x^2} = \frac{GM_S}{(r - x)^2} \implies \frac{r - x}{x} = \sqrt{\frac{M_S}{M_E}} = \sqrt{\frac{2\times 10^{30}}{6\times 10^{24}}} = 577.35$.
  - $x = \frac{1.5\times 10^{11}}{578.35} \approx \mathbf{2.59 \times 10^8\text{ m}}$.

- **Q7.13 — Weight of a Body Halfway Down to Earth's Centre:** A body weighs $63\text{ N}$ on the surface of the Earth. What is the gravitational force on it due to the Earth at a height equal to **half the radius** of the Earth ($h = \frac{R}{2}$)?
  - $g_h = \frac{g}{\left(1 + \frac{1}{2}\right)^2} = \frac{4}{9}g$.
  - $W_h = \frac{4}{9}(63) = \mathbf{28\text{ N}}$.

- **Q7.14 — Weight Halfway Down Inside Earth:** Assuming Earth is a sphere of uniform mass density, how much would a body weigh halfway down to the centre of the Earth ($d = \frac{R}{2}$) if it weighed $250\text{ N}$ on the surface?
  - $g_d = g\left(1 - \frac{d}{R}\right) = g\left(1 - \frac{1}{2}\right) = \frac{g}{2}$.
  - $W_d = \frac{250}{2} = \mathbf{125\text{ N}}$.

- **Q7.15 — Rocket Reaching Height $h = 90\%\text{ of }R$:** A rocket is fired vertically with speed $5\text{ km/s}$ from Earth's surface. How far from the Earth does it go before returning? ($R_E = 6.4\times 10^6\text{ m}$, $g = 9.8\text{ m/s}^2$)
  - By energy conservation: $\frac{1}{2}mv^2 - \frac{GMm}{R} = -\frac{GMm}{R + h} \implies \frac{v^2}{2} = gR - \frac{gR^2}{R + h}$.
  - Substituting $v = 5000\text{ m/s}$, $gR = 6.272\times 10^7$:
    $$1.25\times 10^7 = 6.272\times 10^7\left(1 - \frac{R}{R+h}\right) \implies \frac{R}{R+h} \approx 0.8007 \implies R + h \approx \mathbf{8.0 \times 10^6\text{ m}}$$
  - Distance from surface: $h \approx \mathbf{1.6 \times 10^6\text{ m}} = 1600\text{ km}$.

- **Q7.16 — Escape Speed with Excess Launch Speed:** The escape speed of a projectile on Earth's surface is $11.2\text{ km/s}$. A body is projected out with **thrice** this speed ($3v_e$). What is its speed far away from the Earth (ignore Sun and other planets)?
  - $v_\infty = \sqrt{(3v_e)^2 - v_e^2} = \sqrt{8}\,v_e = 2\sqrt{2}(11.2) \approx \mathbf{31.7\text{ km/s}}$.

- **Q7.17 — Satellite Orbiting at $400\text{ km}$ Altitude:** A satellite orbits the Earth at a height of $400\text{ km}$ above the surface. How much energy must be expended to rocket the satellite out of the Earth's gravitational influence? ($m = 200\text{ kg}$, $M_E = 6.0\times 10^{24}\text{ kg}$, $R_E = 6.4\times 10^6\text{ m}$)
  - Orbit radius: $r = 6.4\times 10^6 + 0.4\times 10^6 = 6.8\times 10^6\text{ m}$.
  - Binding energy:
    $$BE = \frac{GM_E m}{2r} = \frac{6.67\times 10^{-11} \times 6.0\times 10^{24} \times 200}{2 \times 6.8\times 10^6} \approx \mathbf{5.9 \times 10^9\text{ J}}$$

- **Q7.18 — Two Stars Approaching Head-On:** Two stars each of one solar mass ($2 \times 10^{30}\text{ kg}$) are approaching each other for a head-on collision. When they are a distance $10^9\text{ km}$ apart, their speeds are negligible. What is the speed with which they collide? ($R_{\text{star}} = 10^4\text{ km}$)
  - At collision, centre-to-centre distance is $2R = 2\times 10^7\text{ m}$.
  - Conservation of energy:
    $$-\frac{GM^2}{10^{12}} = 2\left(\frac{1}{2}Mv^2\right) - \frac{GM^2}{2\times 10^7} \implies v^2 \approx \frac{GM}{2\times 10^7}$$
    $$v = \sqrt{\frac{6.67\times 10^{-11} \times 2\times 10^{30}}{2\times 10^7}} \approx \mathbf{2.58 \times 10^6\text{ m/s}}$$

- **Q7.19 — Two Heavy Spheres on a Table:** Two heavy spheres each of mass $100\text{ kg}$ and radius $0.10\text{ m}$ are placed $1.0\text{ m}$ apart on a horizontal table. What is the gravitational force and potential at the midpoint of the line joining their centres? Is an object placed at that point in stable or unstable equilibrium?
  - Midpoint distance from each sphere: $r = 0.5\text{ m}$.
  - Net gravitational force: **$\mathbf{0}$** (equal and opposite pulls).
  - Potential at midpoint: $V = 2\left(-\frac{GM}{r}\right) = -\frac{2(6.67\times 10^{-11})(100)}{0.5} \approx \mathbf{-2.7 \times 10^{-8}\text{ J/kg}}$.
  - Equilibrium is **unstable** (any slight displacement toward either sphere pulls it further toward that sphere).

---

## JEE Mains Notes

### 1. Binary Star System (Two-Body Orbital Mechanics)
When two stars of masses $m_1$ and $m_2$ orbit each other under mutual gravity at a constant centre-to-centre separation $d$, they both revolve in circular orbits about their **common centre of mass (COM)** with the **same angular speed $\omega$** and **same time period $T$**:

- **Radii of Orbits:**
  $$r_1 = \frac{m_2 d}{m_1 + m_2}, \qquad r_2 = \frac{m_1 d}{m_1 + m_2} \qquad (r_1 + r_2 = d)$$
- **Angular Speed & Time Period:**
  $$\frac{Gm_1 m_2}{d^2} = m_1 \omega^2 r_1 = \frac{m_1 m_2}{m_1 + m_2}\omega^2 d \implies \omega = \sqrt{\frac{G(m_1 + m_2)}{d^3}}, \qquad T = 2\pi\sqrt{\frac{d^3}{G(m_1 + m_2)}}$$
- **Total Mechanical Energy of the Binary System:**
  $$E = -\frac{Gm_1 m_2}{2d}$$
- **Special Case ($m_1 = m_2 = M$, separation $d = 2R$):**
  $$v = \sqrt{\frac{GM}{4R}} = \frac{1}{2}\sqrt{\frac{GM}{R}}, \qquad T = 4\pi\sqrt{\frac{R^3}{GM}}$$

---

### 2. Gravitational Field & Potential Inside a Solid Sphere Cavity
If a spherical cavity is hollowed out inside a uniform solid sphere of density $\rho$, use the **superposition (negative mass) method**:
- Full sphere of density $+\rho$ centered at $O$.
- Cavity sphere of density $-\rho$ centered at $C$, with offset vector $\vec{a} = \vec{OC}$.

For **any point $P$ inside the cavity** (with $\vec{r}_1 = \vec{OP}$ and $\vec{r}_2 = \vec{CP}$, so $\vec{r}_1 - \vec{r}_2 = \vec{a}$):
$$\vec{E}_P = \vec{E}_{\text{full}} + \vec{E}_{\text{cavity}} = -\frac{4}{3}\pi G\rho\,\vec{r}_1 - \left(-\frac{4}{3}\pi G\rho\,\vec{r}_2\right) = -\frac{4}{3}\pi G\rho(\vec{r}_1 - \vec{r}_2)$$
$$\vec{E}_P = \mathbf{-\frac{4}{3}\pi G\rho\,\vec{a}} \quad (\text{strictly **uniform** in magnitude and direction everywhere inside the cavity!})$$

![Cross-section of a uniform solid sphere with an off-centre spherical cavity showing uniform gravitational field vector](../../../public/images/gravitation/sphere-cavity-uniform-field.png)
*Figure 3: Inside an off-centre spherical cavity within a uniform solid sphere, the gravitational field $\vec{E} = -\frac{4}{3}\pi G\rho\vec{a}$ is strictly uniform and parallel to the line joining the sphere centre $O$ to the cavity centre $C$.*

---

### 3. Elliptical Orbits & Vis-Viva Equation
For a planet/satellite of mass $m$ in an elliptical orbit of semi-major axis $a$ and eccentricity $e$ around a star/planet of mass $M$:
- **Closest Approach (Perihelion / Perigee):** $r_{\min} = a(1 - e)$
- **Farthest Distance (Aphelion / Apogee):** $r_{\max} = a(1 + e)$
- **Semi-major axis:** $a = \frac{r_{\min} + r_{\max}}{2}$
- **Speed Ratio (from Angular Momentum Conservation $r_1 v_1 = r_2 v_2$):**
  $$\frac{v_{\max}}{v_{\min}} = \frac{r_{\max}}{r_{\min}} = \frac{1 + e}{1 - e}$$
- **Total Energy (depends ONLY on $a$):**
  $$E = -\frac{GMm}{2a}$$
- **Vis-Viva Equation (speed at any distance $r$):**
  $$v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right)$$

---

### 4. Tunnel Along a Chord / Diameter of the Earth (SHM)
A smooth straight tunnel is dug through the Earth (uniform density $\rho$, radius $R$) along any chord (or along a diameter). A particle of mass $m$ is released from one end. At distance $x$ from the midpoint of the tunnel, the restoring force component along the tunnel is:
$$F = -m\left(\frac{GM}{R^3}r\right)\cos\theta = -\frac{GMm}{R^3}x = -m\left(\frac{g}{R}\right)x$$
- This is **Simple Harmonic Motion (SHM)** with angular frequency $\omega = \sqrt{\frac{g}{R}}$.
- **Time period (independent of chord length!):**
  $$T = 2\pi\sqrt{\frac{R}{g}} \approx 84.6\text{ min}$$
- **One-way travel time (end to end):** $\frac{T}{2} \approx 42.3\text{ min}$.
- **Maximum speed at the centre of Earth (diameter tunnel):** $v_{\max} = \omega R = \sqrt{gR} \approx 7.9\text{ km/s}$.

---

### 5. Minimum Energy to Project a Body to Height $h$ & Null Point
- **Launching to Maximum Height $h$ (from Earth's surface):**
  $$\frac{1}{2}mv^2 - \frac{GMm}{R} = -\frac{GMm}{R + h} \implies v = \sqrt{\frac{2gh}{1 + \frac{h}{R}}}$$
  - *Shortcut:* To reach $h = R$, $v = \sqrt{gR} = \frac{v_e}{\sqrt{2}}$. To reach $h = nR$, $v = v_e\sqrt{\frac{n}{n + 1}}$.
- **Gravitational Null Point (Zero Net Field between $M_1$ and $M_2$ separated by $d$):**
  Distance $x$ from $M_1$:
  $$x = \frac{d}{1 + \sqrt{\frac{M_2}{M_1}}}$$

---

### 6. Worked Examples — High-Yield JEE Mains Patterns

- **Template A — Maximum Height Reached When Projected with $v = k v_e$ ($k < 1$):**
  *Problem:* A projectile is fired vertically from Earth's surface with speed $v = \frac{v_e}{2}$. Find the maximum height $h$ reached above the surface.
  - Using $v = v_e\sqrt{\frac{h}{R + h}}$:
    $$\frac{1}{2} = \sqrt{\frac{h}{R + h}} \implies \frac{1}{4} = \frac{h}{R + h} \implies R + h = 4h \implies \mathbf{h = \frac{R}{3}}$$

- **Template B — Work Done Moving a Body from Surface to Centre / Cavity:**
  *Problem:* How much work is required by gravity to pull a mass $m$ from Earth's surface to its centre?
  - $V_{\text{surface}} = -\frac{GM}{R}$, $\quad V_{\text{centre}} = -\frac{3GM}{2R}$.
  - $W_{\text{grav}} = -\Delta U = -m(V_{\text{centre}} - V_{\text{surface}}) = -m\left(-\frac{3GM}{2R} + \frac{GM}{R}\right) = \mathbf{+\frac{GMm}{2R} = +\frac{1}{2}mgR}$.

- **Template C — Energy Needed to Launch a Satellite into Orbit at Height $h$:**
  *Problem:* A mass $m$ is launched from Earth's surface into a circular orbit at altitude $h = R$ ($r = 2R$). Find the minimum energy required.
  - Initial energy (at rest on surface): $E_i = -\frac{GMm}{R}$.
  - Final energy (in orbit at $r = 2R$): $E_f = -\frac{GMm}{2(2R)} = -\frac{GMm}{4R}$.
  - Minimum energy required:
    $$\Delta E = E_f - E_i = -\frac{GMm}{4R} - \left(-\frac{GMm}{R}\right) = \mathbf{\frac{3GMm}{4R} = \frac{3}{4}mgR}$$

---

## JEE Mains Questions

**Q1.** Two particles of masses $m$ and $4m$ are separated by a distance $r$. Where is the **gravitational null point** (point where net gravitational field is zero) located along the line joining them?
(A) $\frac{r}{3}$ from $m$ &emsp; (B) $\frac{2r}{3}$ from $m$ &emsp; (C) $\frac{r}{5}$ from $m$ &emsp; (D) $\frac{r}{4}$ from $m$

::: details Show Solution
Using the null-point formula for distance $x$ from mass $M_1 = m$:
$$x = \frac{r}{1 + \sqrt{\frac{M_2}{M_1}}} = \frac{r}{1 + \sqrt{\frac{4m}{m}}} = \frac{r}{1 + 2} = \mathbf{\frac{r}{3}}$$
**Answer: (A)**
:::

---

**Q2.** At what **height $h$** above the Earth's surface (radius $R$) does the acceleration due to gravity drop to $\mathbf{\frac{1}{4}}$ of its value on the surface?
(A) $R$ &emsp; (B) $2R$ &emsp; (C) $\frac{R}{2}$ &emsp; (D) $3R$

::: details Show Solution
$$g_h = \frac{g}{\left(1 + \frac{h}{R}\right)^2} \implies \frac{1}{4} = \frac{1}{\left(1 + \frac{h}{R}\right)^2}$$
Taking the square root of both sides:
$$1 + \frac{h}{R} = 2 \implies \mathbf{h = R}$$
**Answer: (A)**
:::

---

**Q3.** At what **depth $d$** below the Earth's surface (radius $R$, uniform density) is the acceleration due to gravity equal to its value at an altitude $h = 4\text{ km}$ ($h, d \ll R$)?
(A) $8\text{ km}$ &emsp; (B) $4\text{ km}$ &emsp; (C) $2\text{ km}$ &emsp; (D) $16\text{ km}$

::: details Show Solution
For small altitude $h$ and depth $d$ ($h, d \ll R$):
$$g_h = g_d \implies g\left(1 - \frac{2h}{R}\right) = g\left(1 - \frac{d}{R}\right) \implies d = 2h$$
Substituting $h = 4\text{ km}$:
$$d = 2(4) = \mathbf{8\text{ km}}$$
**Answer: (A)**
:::

---

**Q4.** A spherical cavity is hollowed out inside a uniform solid sphere of density $\rho$ and radius $R$. The centre of the cavity $C$ is at a distance $a$ from the centre of the sphere $O$. What is the magnitude of the gravitational field at any point $P$ inside the cavity?
(A) $\frac{4}{3}\pi G\rho a$ &emsp; (B) $\frac{4}{3}\pi G\rho R$ &emsp; (C) $0$ &emsp; (D) $\frac{4}{3}\pi G\rho (R - a)$

::: details Show Solution
![Cross-section of a uniform solid sphere with an off-centre spherical cavity showing uniform gravitational field vector](../../../public/images/gravitation/q4-sphere-cavity.png)

By superposition (full sphere of density $+\rho$ and cavity sphere of density $-\rho$):
$$\vec{E}_P = -\frac{4}{3}\pi G\rho\,\vec{r}_1 - \left(-\frac{4}{3}\pi G\rho\,\vec{r}_2\right) = -\frac{4}{3}\pi G\rho(\vec{r}_1 - \vec{r}_2) = -\frac{4}{3}\pi G\rho\,\vec{a}$$
The magnitude is strictly uniform everywhere inside the cavity:
$$|\vec{E}_P| = \mathbf{\frac{4}{3}\pi G\rho a}$$
**Answer: (A)**
:::

---

**Q5.** A projectile is fired vertically upward from Earth's surface with a speed $v = \frac{v_e}{2}$, where $v_e$ is the escape speed. Neglecting air resistance, what is the **maximum height $h$** reached above Earth's surface (radius $R$)?
(A) $\frac{R}{3}$ &emsp; (B) $\frac{R}{2}$ &emsp; (C) $\frac{R}{4}$ &emsp; (D) $R$

::: details Show Solution
By conservation of energy:
$$\frac{1}{2}mv^2 - \frac{GMm}{R} = -\frac{GMm}{R + h}$$
Since $v = \frac{v_e}{2}$ and $v_e^2 = \frac{2GM}{R} \implies \frac{1}{2}v^2 = \frac{GM}{4R}$:
$$\frac{GM}{4R} - \frac{GM}{R} = -\frac{GM}{R + h} \implies -\frac{3}{4R} = -\frac{1}{R + h}$$
$$R + h = \frac{4R}{3} \implies h = \mathbf{\frac{R}{3}}$$
**Answer: (A)**
:::

---

**Q6.** Two stars, each of mass $M$, revolve in a circular orbit of radius $R$ about their common centre of mass under their mutual gravitational attraction (separated by $2R$). What is the orbital speed $v$ of each star?
(A) $\sqrt{\frac{GM}{4R}}$ &emsp; (B) $\sqrt{\frac{GM}{2R}}$ &emsp; (C) $\sqrt{\frac{GM}{R}}$ &emsp; (D) $\sqrt{\frac{2GM}{R}}$

::: details Show Solution
The gravitational force between the two stars (separated by distance $d = 2R$) provides the centripetal force for circular motion of radius $R$:
$$\frac{GM^2}{(2R)^2} = \frac{Mv^2}{R} \implies \frac{GM}{4R^2} = \frac{v^2}{R} \implies v = \mathbf{\sqrt{\frac{GM}{4R}}}$$
**Answer: (A)**
:::

---

**Q7.** A planet moves around the Sun in an elliptical orbit such that its closest distance (perihelion) is $r_1$ and farthest distance (aphelion) is $r_2$. If the speed at perihelion is $v_1$, what is the speed $v_2$ at aphelion?
(A) $v_1\frac{r_1}{r_2}$ &emsp; (B) $v_1\frac{r_2}{r_1}$ &emsp; (C) $v_1\sqrt{\frac{r_1}{r_2}}$ &emsp; (D) $v_1\sqrt{\frac{r_2}{r_1}}$

::: details Show Solution
By conservation of angular momentum about the Sun ($\vec{\tau} = \vec{0}$):
$$mv_1 r_1 = mv_2 r_2 \implies v_2 = \mathbf{v_1\frac{r_1}{r_2}}$$
**Answer: (A)**
:::

---

**Q8.** A body of mass $m$ is raised from the surface of the Earth (radius $R$) to a height $h = 2R$. What is the **increase in gravitational potential energy** $\Delta U$?
(A) $\frac{2}{3}mgR$ &emsp; (B) $2mgR$ &emsp; (C) $\frac{1}{3}mgR$ &emsp; (D) $\frac{3}{2}mgR$

::: details Show Solution
Using the exact formula for potential energy gain:
$$\Delta U = \frac{mgh}{1 + \frac{h}{R}}$$
Substituting $h = 2R$:
$$\Delta U = \frac{mg(2R)}{1 + 2} = \mathbf{\frac{2}{3}mgR}$$
**Answer: (A)**
:::

---

**Q9.** The minimum energy required to launch a satellite of mass $m$ from Earth's surface (radius $R$) into a circular orbit at an altitude $h = R$ (orbit radius $2R$) is:
(A) $\frac{3}{4}mgR$ &emsp; (B) $\frac{1}{2}mgR$ &emsp; (C) $\frac{1}{4}mgR$ &emsp; (D) $mgR$

::: details Show Solution
- Initial mechanical energy on Earth's surface (at rest): $E_i = -\frac{GMm}{R}$.
- Final total energy in circular orbit at $r = 2R$: $E_f = -\frac{GMm}{2(2R)} = -\frac{GMm}{4R}$.

Minimum energy required:
$$\Delta E = E_f - E_i = -\frac{GMm}{4R} - \left(-\frac{GMm}{R}\right) = \frac{3GMm}{4R} = \mathbf{\frac{3}{4}mgR}$$
**Answer: (A)**
:::

---

**Q10.** A satellite orbits a planet in a circular orbit with kinetic energy $K$. What is its **total mechanical energy $E$** and **gravitational potential energy $U$** respectively?
(A) $-K,\ -2K$ &emsp; (B) $-2K,\ -K$ &emsp; (C) $+K,\ -2K$ &emsp; (D) $-\frac{K}{2},\ -K$

::: details Show Solution
For any circular satellite orbit:
$$K = +\frac{GMm}{2r}, \qquad U = -\frac{GMm}{r} = -2K, \qquad E = K + U = -\frac{GMm}{2r} = -K$$
Thus $E = \mathbf{-K}$ and $U = \mathbf{-2K}$.
**Answer: (A)**
:::

---

**Q11.** A planet has **twice** the mass of Earth and **half** the radius of Earth. If the escape speed from Earth is $v_e$, what is the escape speed from this planet?
(A) $2v_e$ &emsp; (B) $4v_e$ &emsp; (C) $\sqrt{2}\,v_e$ &emsp; (D) $\frac{v_e}{2}$

::: details Show Solution
Using $v_e = \sqrt{\frac{2GM}{R}}$:
$$v_e' = \sqrt{\frac{2G(2M)}{R/2}} = \sqrt{4 \cdot \frac{2GM}{R}} = \mathbf{2v_e}$$
**Answer: (A)**
:::

---

**Q12.** A smooth straight tunnel is dug along a **chord** of the Earth (not passing through the centre). A particle is dropped from rest at one end of the tunnel. What is its time period of oscillation?
(A) $2\pi\sqrt{\frac{R}{g}}$ &emsp; (B) $\pi\sqrt{\frac{R}{g}}$ &emsp; (C) $2\pi\sqrt{\frac{R}{2g}}$ &emsp; (D) Depends on chord length

::: details Show Solution
The restoring force along **any** smooth straight chord tunnel at distance $x$ from its midpoint is:
$$F = -m\left(\frac{g}{R}\right)x$$
Since the angular frequency $\omega = \sqrt{\frac{g}{R}}$ is strictly **independent of the chord length**, the time period is:
$$T = 2\pi\sqrt{\frac{R}{g}} \approx 84.6\text{ min}$$
**Answer: (A)**
:::

---

**Q13.** A body is projected from Earth's surface with speed $v = \sqrt{2}\,v_e$, where $v_e$ is the escape speed. What is its speed when it is very far from the Earth (at $r \to \infty$)?
(A) $v_e$ &emsp; (B) $\sqrt{2}\,v_e$ &emsp; (C) $\sqrt{3}\,v_e$ &emsp; (D) $\frac{v_e}{\sqrt{2}}$

::: details Show Solution
Using the excess speed formula at infinity:
$$v_\infty = \sqrt{v^2 - v_e^2} = \sqrt{(\sqrt{2}\,v_e)^2 - v_e^2} = \sqrt{2v_e^2 - v_e^2} = \mathbf{v_e}$$
**Answer: (A)**
:::

---

**Q14.** The orbital radius of a geostationary satellite is approximately $42,000\text{ km}$ ($T = 24\text{ h}$). What is the approximate time period of a spy satellite orbiting at a height of $R_E$? (Take $R_E \approx 6400\text{ km}$, so orbit radius $\approx 12,800\text{ km}$)
(A) $\sim 4\text{ h}$ &emsp; (B) $\sim 8\text{ h}$ &emsp; (C) $\sim 12\text{ h}$ &emsp; (D) $\sim 2\text{ h}$

::: details Show Solution
By Kepler's 3rd Law ($T^2 \propto r^3$):
$$\frac{T_2}{T_1} = \left(\frac{r_2}{r_1}\right)^{3/2} = \left(\frac{12,800}{42,000}\right)^{3/2} \approx (0.305)^{3/2} \approx 0.168$$
$$T_2 \approx 24 \times 0.168 \approx \mathbf{4.0\text{ h}}$$
**Answer: (A)**
:::

---

**Q15.** What is the ratio of the gravitational potential at the **centre** of a uniform solid sphere to the gravitational potential at its **surface** ($\frac{V_{\text{centre}}}{V_{\text{surface}}}$)?
(A) $\frac{3}{2}$ &emsp; (B) $\frac{2}{3}$ &emsp; (C) $1$ &emsp; (D) $2$

::: details Show Solution
For a uniform solid sphere of mass $M$ and radius $R$:
$$V_{\text{surface}} = -\frac{GM}{R}, \qquad V_{\text{centre}} = -\frac{GM(3R^2 - 0)}{2R^3} = -\frac{3GM}{2R}$$
Ratio:
$$\frac{V_{\text{centre}}}{V_{\text{surface}}} = \frac{-3GM/(2R)}{-GM/R} = \mathbf{\frac{3}{2}}$$
**Answer: (A)**
:::
