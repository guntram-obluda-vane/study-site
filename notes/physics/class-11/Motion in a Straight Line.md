Motion in a Straight Line
School Level Notes + Derivations
1. Mechanics, Kinematics & Frame of Reference
Kinematics is the branch of mechanics that describes the motion of objects without considering the forces causing it.
Rest and Motion: A body is at rest if its position does not change with time relative to a chosen reference point; otherwise, it is in motion. Both are relative terms—a passenger sitting in a moving train is at rest relative to co-passengers but in motion relative to a person standing on the platform.
Point Object (Particle): An object is treated as a point mass when the distance it travels is much larger than its physical dimensions (e.g., a car travelling between two cities, or Earth revolving around the Sun).
One-Dimensional (Rectilinear) Motion: Motion along a straight line, requiring only one coordinate (say x) to specify position as a function of time t.
2. Distance vs. Displacement
Property
Distance (Path Length)
Displacement
Definition
Total length of the actual path covered
Shortest straight-line vector from initial to final position (x=x2-x1)
Quantity Type
Scalar (magnitude only)
Vector (magnitude + direction)
Sign
Always positive (or zero if at rest)
Can be positive, negative, or zero
Relation
$\text{Distance} \ge
\text{Displacement}

If a body moves along a straight line from x1 to x2 and returns to x1, its displacement is 0, while its distance is 2|x2-x1|.
3. Speed & Velocity
Average Speed: Total path length divided by total time interval: $$v_{\text{avg}} = \frac{\text{Total Distance}}{\text{Total Time}}$$
Average Velocity: Net displacement divided by total time interval: $$\vec{v}_{\text{avg}} = \frac{\Delta x}{\Delta t} = \frac{x_2 - x_1}{t_2 - t_1}$$ Note that $|\vec{v}_{\text{avg}}| \le v_{\text{avg}}$ (with equality only when the body moves in one direction without turning back).
Instantaneous Velocity: The velocity of a particle at a specific instant t, defined as the limit of average velocity as t0:
::: info Key Formula — Instantaneous Velocity v=t0xt=dxdt
 :::
Instantaneous Speed: The magnitude of instantaneous velocity (|v|). Unlike average values, instantaneous speed is always equal to the magnitude of instantaneous velocity.
Uniform Motion: When a body covers equal displacements in equal intervals of time, its velocity is constant (a=0). Its position–time relation is x(t)=x0+vt.
4. Acceleration
Acceleration is the time rate of change of velocity. It is a vector quantity with SI unit $\text{m/s}^2$ and dimensions [LT-2].
Average Acceleration: $a_{\text{avg}} = \frac{\Delta v}{\Delta t} = \frac{v_2 - v_1}{t_2 - t_1}$.
Instantaneous Acceleration:
::: info Key Formula — Instantaneous Acceleration a=t0vt=dvdt=d2xdt2=vdvdx
 :::
Retardation (Deceleration): When acceleration acts opposite to the direction of velocity, the speed of the body decreases. (Note: negative acceleration does not always mean deceleration—if velocity is also negative, the object speeds up in the negative direction!)
5. Graphical Analysis of 1D Motion
Understanding the slope and area of kinematic graphs is essential for both board exams and JEE:
Position–Time (x–t) Graph:
Slope at any point gives instantaneous velocity (v=dxdt).
Straight line parallel to the time axis $\implies$ body at rest (v=0).
Inclined straight line $\implies$ uniform velocity (a=0).
Curve bending upward (concave up) $\implies$ positive acceleration (a>0); bending downward (concave down) $\implies$ negative acceleration (a<0).
Velocity–Time (v–t) Graph:
Slope gives instantaneous acceleration (a=dvdt).
Area under the v–t curve gives displacement (signed area: above t-axis is positive, below is negative). The sum of absolute areas gives total distance travelled.
Acceleration–Time (a–t) Graph:
Area under the a–t curve between t1 and t2 gives the change in velocity (v=v2-v1).
 Figure 1: Side-by-side comparison of x–t, v–t, and a–t graphs for uniformly accelerated motion starting with initial velocity u>0 and constant acceleration a>0.
6. Equations of Motion for Uniform Acceleration (Derivation)
For a body moving along a straight line with initial velocity u (at t=0) and constant acceleration a, let its velocity be v and displacement be s (or x-x0) at time t.
(A) Velocity–Time Relation (v=u+at)
By definition, $a = \frac{dv}{dt} \implies dv = a\,dt$. Integrating from t=0 (v=u) to t (v=v): $$\int_u^v dv = \int_0^t a\,dt \implies v - u = at \implies v = u + at$$
(B) Displacement–Time Relation (s=ut+12at2)
By definition, $v = \frac{ds}{dt} \implies ds = v\,dt = (u + at)\,dt$. Integrating from t=0 (s=0) to t (s=s): $$\int_0^s ds = \int_0^t (u + at)\,dt \implies s = ut + \frac{1}{2}at^2$$
(C) Velocity–Displacement Relation (v2-u2=2as)
Using the chain rule, $a = \frac{dv}{dt} = \frac{dv}{ds}\cdot\frac{ds}{dt} = v\frac{dv}{ds} \implies v\,dv = a\,ds$. Integrating from s=0 (v=u) to s (v=v): $$\int_u^v v\,dv = \int_0^s a\,ds \implies \frac{v^2 - u^2}{2} = as \implies v^2 - u^2 = 2as$$
(D) Distance Travelled in the $n^{\text{th}}$ Second (sn)
The displacement in the $n^{\text{th}}$ second equals the displacement in n seconds minus the displacement in (n-1) seconds: sn=un+12an2-u(n-1)+12a(n-1)2=u+a2(2n-1)
::: tip Key Condition These four equations are valid only when acceleration a is strictly constant (in both magnitude and direction). If a varies with t, x, or v, you must integrate directly using calculus. :::
7. Motion Under Gravity (Free Fall)
When an object moves solely under Earth's gravitational pull (air resistance neglected), it experiences a constant downward acceleration $g \approx 9.8\text{ m/s}^2$ (often taken as $10\text{ m/s}^2$ for quick calculations). Taking upward as positive (a=-g):
v=u-gt
h=ut-12gt2
v2=u2-2gh
For a ball thrown vertically upward with initial speed u:
Maximum height reached: At the top, $v = 0 \implies H_{\max} = \frac{u^2}{2g}$.
Time of ascent (ta) = Time of descent (td): ta=td=ug.
Total time of flight: T=2ug.
Speed on returning to the throw point: Equals u (directed downward).
 Figure 2: A ball thrown vertically upward shows velocity decreasing to zero at peak height while gravitational acceleration g remains constant downward throughout.
8. Relative Velocity in One Dimension
If two bodies A and B move along the same straight line with velocities vA and vB (measured with respect to the ground), the relative velocity of A with respect to B is:
vAB=vA-vB
Similarly, the relative velocity of B with respect to A is vBA=vB-vA=-vAB.
Same direction: Relative speed is |vA-vB| (speeds subtract).
Opposite directions: Relative speed is |vA+vB| (speeds add).
Overtaking / Meeting: The time to close an initial separation d is t=d|vAB|.

Short Notes
::: tip Core Formula Sheet
Distance & Displacement: $\text{Distance} \ge |\Delta x|$, where x=xf-xi. Equality holds only for straight-line motion without turning back.
Average Speed & Velocity: $v_{\text{avg}} = \frac{\text{Total Distance}}{\text{Total Time}}$; $\vec{v}_{\text{avg}} = \frac{\Delta x}{\Delta t} = \frac{x_2 - x_1}{t_2 - t_1}$.
Instantaneous Velocity & Speed: v=dxdt; instantaneous speed =|v|.
Instantaneous Acceleration: a=dvdt=d2xdt2=vdvdx.
Kinematic Equations (Constant a ONLY):
v=u+at
s=ut+12at2=u+v2t
v2-u2=2as
sn=u+a2(2n-1)
Free Fall (a=-g, upward positive): v=u-gt, h=ut-12gt2, v2=u2-2gh.
Vertical Throw (u upward): H=u22g; ta=td=ug; T=2ug.
Relative Velocity (1D): vAB=vA-vB; time to meet/overtake =d|vAB|. :::
Graph Interpretation Quick Reference
Graph
Slope Gives
Area Under Curve Gives
Key Visual Cue
x–t
Instantaneous velocity (v)
—
Concave up $\implies a > 0$; concave down $\implies a < 0$
v–t
Instantaneous acceleration (a)
Signed area = Displacement; sum of $
A
a–t
Jerk (da/dt)
Change in velocity (v=v2-v1)
Area  final velocity unless u=0
v–x
dv/dx (so $a = v \times \text{slope}$)
—
Helpful when a is given as a function of x

Average Speed Shortcuts
Equal distances (d,d) covered at speeds v1,v2: $$v_{\text{avg}} = \frac{2v_1 v_2}{v_1 + v_2} \quad \text{(Harmonic Mean)}$$
Equal time intervals (t,t) covered at speeds v1,v2: $$v_{\text{avg}} = \frac{v_1 + v_2}{2} \quad \text{(Arithmetic Mean)}$$
Note: $v_{\text{AM}} \ge v_{\text{HM}}$, with equality only if v1=v2.
::: warning High-Speed Shortcuts & Common Traps
Galileo's Law of Odd Numbers: A body dropped from rest (u=0, constant a) covers distances in successive equal time intervals ($t, t, t, \dots$) in the ratio $1 : 3 : 5 : 7 : \dots : (2n-1)$.
Stopping Distance: $s_{\text{stop}} = \frac{u^2}{2a} \implies s_{\text{stop}} \propto u^2$ (doubling speed quadruples stopping distance!).
Reaction Time (tr): Total stopping distance =utr+u22a.
Height from Time of Passing (h): If a ball thrown upward passes a height h at times t1 and t2, then: $$T = t_1 + t_2, \qquad u = \frac{g(t_1 + t_2)}{2}, \qquad h = \frac{1}{2}g t_1 t_2$$
Dropped from a Moving Balloon/Lift: The object inherits the initial velocity of the balloon/lift at the moment of release (with acceleration a=-g immediately afterward).
Retardation Trap: Never assume a<0 means slowing down. A particle slows down only when v and a have opposite signs (va<0), and speeds up when va>0.
Last-Second Trick (Free Fall): The distance fallen in the last 1 second of upward flight (before reaching H) is always $\frac{1}{2}g \approx 4.9\text{ m}$, regardless of initial throw speed u. :::

Derivations One Shot
1. First Equation of Motion (v=u+at) — Calculus Method
By definition, instantaneous acceleration is the time rate of change of velocity:
$$a = \frac{dv}{dt} \implies dv = a\,dt$$
For a body starting with initial velocity u at t=0 and reaching velocity v at time t under constant acceleration a, integrate both sides within their corresponding limits:
$$\int_{u}^{v} dv = \int_{0}^{t} a\,dt = a\int_{0}^{t} dt$$ $$[v]_{u}^{v} = a[t]_{0}^{t} \implies v - u = at \implies v = u + at$$

2. Second Equation of Motion (s=ut+12at2) — Calculus Method
By definition, instantaneous velocity is the time rate of change of displacement:
$$v = \frac{ds}{dt} \implies ds = v\,dt$$
Substituting v=u+at from the first equation of motion:
$$ds = (u + at)\,dt$$
Assuming s=0 at t=0 and displacement is s at time t, integrate both sides:
$$\int_{0}^{s} ds = \int_{0}^{t} (u + at)\,dt = u\int_{0}^{t} dt + a\int_{0}^{t} t\,dt$$ $$s = ut + a\left[\frac{t^2}{2}\right]_{0}^{t} \implies s = ut + \frac{1}{2}at^2$$

3. Third Equation of Motion (v2-u2=2as) — Calculus Method
Using the chain rule on the definition of instantaneous acceleration:
$$a = \frac{dv}{dt} = \frac{dv}{ds}\cdot\frac{ds}{dt} = v\frac{dv}{ds} \implies v\,dv = a\,ds$$
For constant acceleration a, integrate from initial state (s=0,v=u) to final state (s=s,v=v):
$$\int_{u}^{v} v\,dv = \int_{0}^{s} a\,ds = a\int_{0}^{s} ds$$ $$\left[\frac{v^2}{2}\right]_{u}^{v} = a[s]_{0}^{s} \implies \frac{v^2 - u^2}{2} = as \implies v^2 - u^2 = 2as$$

4. Distance Travelled in the $n^{\text{th}}$ Second (sn)
The distance covered specifically during the $n^{\text{th}}$ second (between t=n-1 and t=n) is:
sn=s(n)-s(n-1)
Using s(t)=ut+12at2:
sn=un+12an2-u(n-1)+12a(n-1)2
 $$s_n = u\big(n - (n - 1)\big) + \frac{1}{2}a\big[n^2 - (n^2 - 2n + 1)\big]$$ sn=u+a2(2n-1)

5. Graphical Derivation of Equations of Motion (v–t Graph)
Consider a body moving with initial velocity u at t=0 (A), accelerating uniformly to velocity v at time t (B). Draw perpendiculars BC to the time axis and AD parallel to the time axis (intersecting BC at D).
 Figure 3: Velocity–time (v–t) graph showing rectangle OADC and right triangle ABD used to derive all three kinematic equations.
First Equation (v=u+at): The slope of the v–t line AB equals the constant acceleration a: $$a = \frac{BD}{AD} = \frac{BC - CD}{OC} = \frac{v - u}{t} \implies v = u + at$$
Second Equation (s=ut+12at2): Displacement s equals the total area under the v–t curve (OABC): $$s = \text{Area}(OADC) + \text{Area}(\triangle ABD) = (OA \times OC) + \frac{1}{2}(AD \times BD)$$ Substituting OA=u, OC=AD=t, and BD=v-u=at: s=ut+12(t)(at)=ut+12at2
Third Equation (v2-u2=2as): Using the area of the trapezium OABC: s=12(OA+BC)OC=12(u+v)t
 Substituting t=v-ua from the first equation: $$s = \frac{1}{2}(u + v)\left(\frac{v - u}{a}\right) = \frac{v^2 - u^2}{2a} \implies v^2 - u^2 = 2as$$

6. Stopping Distance Formula (ds=u22a)
When brakes are applied to a vehicle moving with initial velocity u, it undergoes a constant retardation -a until it comes to rest (v=0). From the third equation of motion:
$$0^2 - u^2 = 2(-a)d_s \implies -u^2 = -2ad_s \implies d_s = \frac{u^2}{2a}$$
Since a is constant for a given road–tyre pair, dsu2.

NCERT Solutions
In-Text Examples
Example 2.1 — Instantaneous Velocity & Average Velocity: The position of an object moving along the x-axis is given by x=a+bt2, where $a = 8.5\text{ m}$, $b = 2.5\text{ m/s}^2$, and t is in seconds. Find the velocity at $t = 0\text{ s}$ and $t = 2.0\text{ s}$, and the average velocity between $t = 2.0\text{ s}$ and $t = 4.0\text{ s}$.
Instantaneous velocity: $v = \frac{dx}{dt} = \frac{d}{dt}(a + bt^2) = 2bt = 5.0t\text{ m/s}$.
At $t = 0\text{ s}$: $v = \mathbf{0\text{ m/s}}$.
At $t = 2.0\text{ s}$: $v = 5.0(2.0) = \mathbf{10\text{ m/s}}$.
Average velocity between $t = 2.0\text{ s}$ and $t = 4.0\text{ s}$: $$v_{\text{avg}} = \frac{x(4.0) - x(2.0)}{4.0 - 2.0} = \frac{[a + 16b] - [a + 4b]}{2.0} = \frac{12b}{2.0} = 6b = 6(2.5) = \mathbf{15\text{ m/s}}$$
Example 2.2 — Free Fall from a Building: A ball is thrown vertically upwards with a velocity of $20\text{ m/s}$ from the top of a multi-storey building of height $25.0\text{ m}$ ($g = 10\text{ m/s}^2$).
(a) Maximum height from the point of projection: At peak height, v=0. Taking upward as positive (a=-g): $$v^2 = u^2 + 2ay \implies 0 = (20)^2 + 2(-10)y \implies y = \mathbf{20\text{ m}}$$
(b) Total time before hitting the ground: Taking origin at projection point (y0=0), the ground is at $y = -25\text{ m}$: $$y = ut + \frac{1}{2}at^2 \implies -25 = 20t - 5t^2 \implies t^2 - 4t - 5 = 0 \implies (t - 5)(t + 1) = 0$$ Discarding negative time, $t = \mathbf{5\text{ s}}$.
Example 2.3 — Stopping Distance of Vehicles: Show that the stopping distance ds is proportional to the square of initial velocity v0.
With final velocity v=0 and constant retardation a, from v2=v02+2ax: $$0 = v_0^2 + 2ad_s \implies d_s = -\frac{v_0^2}{2a}$$
Since braking deceleration a is negative and constant for a given vehicle/road, dsv02.
Example 2.4 — Reaction Time: A ruler dropped vertically falls a distance $d = 21.0\text{ cm} = 0.21\text{ m}$ before being caught. Estimate reaction time tr ($g = 9.8\text{ m/s}^2$). $$d = \frac{1}{2}gt_r^2 \implies t_r = \sqrt{\frac{2d}{g}} = \sqrt{\frac{2(0.21)}{9.8}} = \sqrt{0.04286} \approx \mathbf{0.2\text{ s}}$$

Back Exercise Questions
Q2.1 — Point Object Approximation: In which of the following examples can the body be considered approximately a point object?
(a) A railway carriage moving without jerks between two stations: Yes (size of carriage  distance between stations).
(b) A monkey sitting on top of a man cycling smoothly on a circular track: Yes (size of monkey  circumference of track).
(c) A spinning cricket ball turning sharply on hitting the ground: No (size of ball is comparable to the sharp turning distance/bounce).
(d) A tumbling beaker slipped off the edge of a table: No (size of beaker is comparable to the height of the table).
Q2.2 — Position–Time Graph of Two Children:
(a) Lives closer to school: A (starts closer to O on the x-axis).
(b) Starts earlier: A (starts at t=0, whereas B starts at a later time).
(c) Walks faster: B (has a steeper slope on the x–t graph).
(d) Reaches home at same/different time: Same time (both lines end at the same horizontal position/time coordinate, or B reaches home at an earlier/same moment depending on graph).
(e) Overtakes on the road: B overtakes A once (the two lines intersect at one point).
Q2.3 — Woman's Walk to Office: A woman starts from home at $9{:}00\text{ am}$, walks at $5\text{ km/h}$ on a straight road to her office $2.5\text{ km}$ away, stays until $5{:}00\text{ pm}$, and returns home by auto at $25\text{ km/h}$.
Time to reach office: $t_1 = \frac{2.5}{5} = 0.5\text{ h} = 30\text{ min}$ (arrives at $9{:}30\text{ am}$).
Stays at office ($x = 2.5\text{ km}$): $9{:}30\text{ am}$ to $5{:}00\text{ pm}$ (horizontal line on x–t graph).
Time to return home: $t_2 = \frac{2.5}{25} = 0.1\text{ h} = 6\text{ min}$ (reaches home at $5{:}06\text{ pm}$).
Q2.4 — Drunkard in a Narrow Lane: A drunkard takes 5 steps forward and 3 steps backward (each step $1\text{ m}$ long, taking $1\text{ s}$). There is a pit $13\text{ m}$ away from the start.
Net displacement in 1 cycle ($8\text{ s}$): $5 - 3 = 2\text{ m}$ forward.
After 4 cycles ($32\text{ s}$): distance from start $= 4 \times 2 = 8\text{ m}$.
In the next $5\text{ s}$ (5 forward steps), he covers $8 + 5 = 13\text{ m}$ and falls into the pit!
Total time taken: $32 + 5 = \mathbf{37\text{ s}}$.
Q2.5 — Stopping Distance & Time of a Car: A car moving along a straight highway at $126\text{ km/h}$ is brought to a stop within $200\text{ m}$. Find the retardation and time taken.
Initial speed: $u = 126 \times \frac{5}{18} = 35\text{ m/s}$, v=0, $s = 200\text{ m}$.
Retardation: $v^2 = u^2 + 2as \implies 0 = (35)^2 + 2a(200) \implies a = -\frac{1225}{400} = \mathbf{-3.06\text{ m/s}^2}$.
Stopping time: $v = u + at \implies 0 = 35 - 3.06t \implies t \approx \mathbf{11.4\text{ s}}$.
Q2.6 — Ball Thrown Vertically Upward: A player throws a ball upwards with an initial speed of $29.4\text{ m/s}$.
(a) Direction of acceleration during upward motion: Vertically downward ($9.8\text{ m/s}^2$).
(b) Velocity and acceleration at the highest point: $v = 0\text{ m/s}$, $a = 9.8\text{ m/s}^2$ vertically downward.
(c) Taking the highest point as x=0,t=0 and downward as positive:
Upward motion: x>0, v<0, a>0.
Downward motion: x>0, v>0, a>0.
(d) Height reached and time of return: $$H = \frac{u^2}{2g} = \frac{(29.4)^2}{2(9.8)} = \mathbf{44.1\text{ m}}, \qquad T = \frac{2u}{g} = \frac{2(29.4)}{9.8} = \mathbf{6\text{ s}}$$
Q2.7 — Conceptual True/False Statements: A particle in 1D motion:
(a) Zero speed at an instant may have non-zero acceleration at that instant: True (e.g., ball at the highest point of vertical throw).
(b) Zero speed may have non-zero velocity: False (speed is the magnitude of velocity).
(c) Constant speed must have zero acceleration: True (in 1D motion, direction cannot change without reversing through zero speed).
(d) Positive value of acceleration must be speeding up: False (if velocity is negative, positive acceleration slows it down).
Q2.8 — Ball Dropped & Bouncing: A ball is dropped from a height of $90\text{ m}$ on a floor. At each collision, it loses one-tenth of its speed ($v_{\text{after}} = 0.9\,v_{\text{before}}$).
First impact speed: $v_1 = \sqrt{2gh} = \sqrt{2(9.8)(90)} = \sqrt{1764} = 42\text{ m/s}$.
Time to fall: $t_1 = \frac{v_1}{g} = \frac{42}{9.8} \approx 4.29\text{ s}$.
Rebound speed: $v_1' = 0.9 \times 42 = 37.8\text{ m/s}$.
Time to reach peak: $t_{\text{up}} = \frac{37.8}{9.8} \approx 3.86\text{ s}$ (so it hits the floor a second time at $4.29 + 2(3.86) = \mathbf{12.0\text{ s}}$).
Rebound height: $h_1 = \frac{(37.8)^2}{2(9.8)} = 0.81 \times 90 = \mathbf{72.9\text{ m}}$.
Q2.9 — Average Velocity vs. Average Speed: Explain clearly why the magnitude of average velocity is not always equal to average speed, and why instantaneous speed is always equal to the magnitude of instantaneous velocity.
Over a finite time interval t, $|\text{Displacement}| \le \text{Distance}$ (equality holds only if there is no reversal of direction). Hence $|\vec{v}_{\text{avg}}| \le v_{\text{avg}}$.
As t0, the interval is infinitesimally small so the particle cannot reverse direction within it; thus $|\Delta \vec{r}| = \text{distance}$ and $|\vec{v}_{\text{inst}}| = v_{\text{inst}}$.
Q2.10 — Man Walking to Market: A man walks at $5\text{ km/h}$ to a market $2.5\text{ km}$ away, finds it closed, and walks back at $7.5\text{ km/h}$.
Time going: $t_1 = \frac{2.5}{5} = 0.5\text{ h} = 30\text{ min}$. Time returning: $t_2 = \frac{2.5}{7.5} = \frac{1}{3}\text{ h} = 20\text{ min}$.
(a) Over 0 to $30\text{ min}$: $v_{\text{avg}} = \mathbf{5\text{ km/h}}$, $|\vec{v}_{\text{avg}}| = \mathbf{5\text{ km/h}}$.
(b) Over 0 to $50\text{ min}$: Total distance $= 5\text{ km}$, displacement $= 0\text{ km}$. $$v_{\text{avg}} = \frac{5}{50/60} = \mathbf{6\text{ km/h}}, \qquad |\vec{v}_{\text{avg}}| = \mathbf{0\text{ km/h}}$$
(c) Over 0 to $40\text{ min}$: In the extra $10\text{ min}$ returning, distance $= 7.5 \times \frac{10}{60} = 1.25\text{ km}$. Total distance $= 2.5 + 1.25 = 3.75\text{ km}$; net displacement $= 2.5 - 1.25 = 1.25\text{ km}$. $$v_{\text{avg}} = \frac{3.75}{40/60} = \mathbf{5.625\text{ km/h}}, \qquad |\vec{v}_{\text{avg}}| = \frac{1.25}{40/60} = \mathbf{1.875\text{ km/h}}$$
Q2.11 — Constant Speed vs. Acceleration (Careful Wording): In 1D motion, constant speed implies zero acceleration. (In 2D/3D, uniform circular motion has constant speed but non-zero centripetal acceleration.)
Q2.12 — Invalid Kinematic Graphs: Explain why a given 1D graph cannot represent physical motion:
A particle cannot have two different positions at the same instant t.
A particle cannot have two different velocities at the same instant t.
Speed (and total path length) can never be negative, and total path length can never decrease with time.
 Figure 4: Four classic impossible 1D graphs: (a) double-valued x–t, (b) double-valued v–t, (c) negative speed, and (d) decreasing total path length.
Q2.13 — Finding Acceleration from x–t Graph Slope: (Qualitative graph question) A straight line with positive slope has a=0; a curve bending upward (concave up) has a>0; a curve bending downward (concave down) has a<0.
Q2.14 — Speed–Time Graph of a Particle: A particle moves in 1D with constant acceleration/deceleration. The distance covered is the total area under the speed–time curve between the given times, and average speed is $\frac{\text{Total Area}}{\text{Total Time}}$.
Q2.15 — Sign of x,v,a at Three Points on x–t Curve:
In a hill/valley x–t curve: sign of x is read directly from the y-axis; sign of v is the sign of the slope (tangent); sign of a is positive if concave up (cup-shaped) and negative if concave down (cap-shaped).
Q2.16 — Comparing Equal Intervals on a v–t Graph: In equal intervals of time t, the interval with the steepest slope has the largest magnitude of average acceleration, and the interval with the highest average vertical value has the largest average speed.
Q2.17 — Two Stones Thrown from a Cliff: A stone is thrown down with speed u and another thrown up with the same speed u from a cliff of height h. Both strike the ground with the same final speed v=u2+2gh (because when the upward stone returns to the cliff edge, its speed is u downward—identical to the first stone).
Q2.18 — Police Van & Thief's Car (Relative Velocity): A police van moving at $30\text{ km/h}$ fires a bullet at a thief's car speeding away in the same direction at $192\text{ km/h}$. Muzzle speed of the bullet is $150\text{ m/s}$. Find the speed with which the bullet hits the thief's car.
Speed of van: $v_p = 30 \times \frac{5}{18} = 8.33\text{ m/s}$.
Actual speed of bullet (ground frame): $v_b = 150 + 8.33 = 158.33\text{ m/s}$.
Speed of thief's car: $v_t = 192 \times \frac{5}{18} = 53.33\text{ m/s}$.
Relative speed of bullet hitting thief's car: $$v_{bt} = v_b - v_t = 158.33 - 53.33 = \mathbf{105\text{ m/s}}$$

JEE Mains Notes
1. Variable Acceleration (Calculus-Driven Kinematics)
When acceleration a is not constant, kinematic equations (v=u+at, s=ut+12at2, v2-u2=2as) are strictly invalid. Match the given function to the right differential equation:
Given Relation
Method / Integration Setup
Key Formula
a=f(t)
Separate variables: $dv = f(t)\,dt$
$v(t) = u + \int_0^t f(t)\,dt$
a=f(x)
Chain rule: $v\,dv = f(x)\,dx$
$\frac{v^2 - u^2}{2} = \int_{x_0}^x f(x)\,dx$
a=f(v)
Separate variables: dvf(v)=dt or $\frac{v\,dv}{f(v)} = dx$
Gives v(t) or v(x) directly
x=f(t)
Differentiate once for v, twice for a
v=dxdt, a=d2xdt2

Velocity reversal check: Set v(t)=0 to find turning-point instants t0. To compute total distance on [t1,t2], split the displacement at every turning point: $$\text{Distance} = |x(t_0) - x(t_1)| + |x(t_2) - x(t_0)|$$
Maximum / minimum velocity: Set dvdt=a=0 and verify the sign change of a.

2. Graph Conversions & Non-Standard Axes (JEE High-Yield)
JEE Mains frequently tests graphs whose axes are not the standard x–t or v–t:
v2 vs. x Graph: Since v2=u2+2ax, this is a straight line for constant acceleration with: $$\text{Slope} = 2a, \qquad y\text{-intercept} = u^2$$
a vs. x Graph: Since $v\,dv = a\,dx$, the signed area under the a–x curve gives: $$\text{Area} = \int_{x_1}^{x_2} a\,dx = \frac{v_2^2 - v_1^2}{2}$$
xt vs. t Graph: Since $s = ut + \frac{1}{2}at^2 \implies \frac{s}{t} = u + \frac{1}{2}at$, this is a straight line with slope =a2 and y-intercept =u.
x–t to v–t conversion rules:
Concave up $\implies a > 0$ (v–t slope is positive).
Concave down $\implies a < 0$ (v–t slope is negative).
Local peak/valley on x–t $\implies$ v–t crosses the t-axis (v=0).
 Figure 5: (a) Straight-line v2–x plot with slope 2a and intercept u2; (b) a–x plot where shaded area equals 12(v22-v12).

3. Distance vs. Displacement with Variable Motion
For a particle moving under constant acceleration with initial velocity u and opposing retardation a, it stops and reverses direction at $t_{\text{turn}} = \frac{u}{a}$.
Total distance in $n^{\text{th}}$ second when the particle reverses direction inside the $n^{\text{th}}$ second (i.e., $n - 1 < t_{\text{turn}} < n$):
Trap: sn=u+a2(2n-1) gives displacement, NOT distance!
Split at $t_{\text{turn}}$: $$d_n = \frac{1}{2}a(t_{\text{turn}} - (n-1))^2 + \frac{1}{2}a(n - t_{\text{turn}})^2$$

4. Motion Under Gravity — JEE Standard Patterns
Two-height symmetry: A ball projected upward with speed u passes height h at times t1 and t2 (roots of 12gt2-ut+h=0):
By Vieta's formulas: t1+t2=2ug=T and $t_1 t_2 = \frac{2h}{g} \implies h = \frac{1}{2}gt_1 t_2$.
Peak height above that level: H=18g(t2-t1)2.
Water drops falling at regular intervals : If the $1^{\text{st}}$ drop hits the ground (height H) when the $n^{\text{th}}$ drop is just leaving the tap, the time taken by the $1^{\text{st}}$ drop is (n-1). The distances of successive drops from the tap are in the ratio $1^2 : 2^2 : 3^2 : \dots$, and the gaps between consecutive drops are in the ratio $1 : 3 : 5 : \dots$.
Motion under constant air drag (resistance R giving deceleration b):
Going up: net deceleration $= g + b \implies t_{\text{up}} = \frac{u}{g + b}$, H=u22(g+b).
Coming down: net acceleration $= g - b \implies t_{\text{down}} = \sqrt{\frac{2H_{\max}}{g - b}} = \frac{u}{\sqrt{g^2 - b^2}}$.
Key Result: Always $t_{\text{down}} > t_{\text{up}}$ and return speed $v_{\text{return}} = u\sqrt{\frac{g - b}{g + b}} < u$.

5. Relative Motion & Chase Problems (1D)
Minimum separation / overtaking condition: For a chasing body A (behind by distance d, initial velocity uA, acceleration aA) to just catch body B (velocity uB, acceleration aB), write relative kinematics: $$s_{\text{rel}} = u_{\text{rel}}t + \frac{1}{2}a_{\text{rel}}t^2$$
Catching requires $s_{\text{rel}} = d$ to have real roots $\implies$ discriminant 0: $$u_{\text{rel}}^2 + 2a_{\text{rel}}d \ge 0$$
Just misses / minimum separation: Occurs when relative velocity becomes zero ($v_{\text{rel}} = 0$). At that instant, $d_{\min} = d - \frac{u_{\text{rel}}^2}{2|a_{\text{rel}}|}$.
Elevator / moving platform: For a coin dropped inside an elevator accelerating upward with a0, its effective acceleration relative to the elevator floor is $g_{\text{eff}} = g + a_0$ (and g-a0 if accelerating downward).

6. Variable-Acceleration Calculus Patterns (Worked Examples)
When acceleration depends on velocity (a=f(v)) or position (a=f(x)), standard kinematic equations fail completely. Keep these three classic JEE Mains templates ready:
Template A — Deceleration Proportional to Velocity (a=-kv): $$\frac{dv}{dt} = -kv \implies \ln\left(\frac{v}{u}\right) = -kt \implies v(t) = u e^{-kt}$$ And using $v\frac{dv}{dx} = -kv \implies dv = -k\,dx$: $$v(x) = u - kx \implies \text{Total stopping distance } x_{\max} = \frac{u}{k}$$ (Notice it takes infinite time to reach v=0, yet it stops in a finite distance uk!)
Template B — Deceleration Proportional to v (a=-kv): $$\frac{dv}{dt} = -k v^{1/2} \implies \int_u^0 v^{-1/2}\,dv = -k\int_0^T dt \implies 2\sqrt{u} = kT \implies T = \frac{2\sqrt{u}}{k}$$ And for stopping distance using $v\frac{dv}{dx} = -k v^{1/2} \implies v^{1/2}\,dv = -k\,dx$: $$\frac{2}{3}u^{3/2} = k x_{\max} \implies x_{\max} = \frac{2u^{3/2}}{3k}$$
Template C — Worked Example (Direction Reversal Inside the $n^{\text{th}}$ Second): Problem: A particle starts from x=0 with $u = 10\text{ m/s}$ and constant retardation $a = -4\text{ m/s}^2$. Find the distance and displacement in the $3^{\text{rd}}$ second (t=2 to $t = 3\text{ s}$).
Turning point: $v = u + at = 0 \implies 10 - 4t_{\text{turn}} = 0 \implies t_{\text{turn}} = 2.5\text{ s}$ (lies inside the $3^{\text{rd}}$ second!).
Displacement in $3^{\text{rd}}$ second: $s_3 = u + \frac{a}{2}(2(3) - 1) = 10 - 2(5) = \mathbf{0\text{ m}}$.
Distance in $3^{\text{rd}}$ second: Split at $t_{\text{turn}} = 2.5\text{ s}$: $$d_3 = \left|\frac{1}{2}a(2.5 - 2)^2\right| + \left|\frac{1}{2}a(3 - 2.5)^2\right| = \frac{1}{2}(4)(0.25) + \frac{1}{2}(4)(0.25) = 0.5 + 0.5 = \mathbf{1.0\text{ m}}$$

7. Graph-Reading & Area-Trap Rules (JEE Mains Favorite)
Displacement vs. Distance from v–t Graph: If the v–t graph has area A1 above the t-axis and area A2 below the t-axis: $$\text{Displacement} = A_1 - A_2, \qquad \text{Distance} = A_1 + A_2$$
Finding a on a Curved v–t Graph: It is the point of steepest tangent (inflection point), not the peak of the graph (at the peak, a=0).
Converting v–x Straight Line to a–x: If v=-mx+c (straight line with negative slope -m and positive intercept c): a=vdvdx=(-mx+c)(-m)=m2x-mc
 So the a–x graph is a straight line with positive slope m2 and negative y-intercept -mc!
 Figure 6: A straight line on a v–x plot (v=-mx+c) maps to a rising straight line on an a–x plot (a=m2x-mc) passing through zero acceleration at x=c/m.

JEE Mains Questions
Q1. A particle moves along a straight line such that its displacement at any time t is given by s=t3-6t2+3t+4 metres. What is its velocity when the acceleration is zero? (A) $3\text{ m/s}$   (B) $-12\text{ m/s}$   (C) $42\text{ m/s}$   (D) $-9\text{ m/s}$
::: details Show Solution Differentiate displacement s(t) to find velocity v(t) and acceleration a(t): v=dsdt=3t2-12t+3
 a=dvdt=6t-12
 Set acceleration to zero: $$6t - 12 = 0 \implies t = 2\text{ s}$$ Substitute $t = 2\text{ s}$ into the velocity equation: $$v(2) = 3(2)^2 - 12(2) + 3 = 12 - 24 + 3 = \mathbf{-9\text{ m/s}}$$ Answer: (D) :::

Q2. A particle starts from rest and moves with a constant acceleration. It travels a distance x1 in the first $10\text{ s}$ and a distance x2 in the next $10\text{ s}$. What is the relation between x1 and x2? (A) x2=x1   (B) x2=2x1   (C) x2=3x1   (D) x2=4x1
::: details Show Solution Since the particle starts from rest (u=0) with constant acceleration a: x1=12a(10)2=50a
 Total distance covered in $20\text{ s}$: x1+x2=12a(20)2=200a
 Therefore, distance covered in the next $10\text{ s}$: $$x_2 = 200a - 50a = 150a = \mathbf{3x_1}$$ (Shortcut: By Galileo's law of odd numbers, distances in equal successive time intervals are in the ratio $1 : 3 : 5 : \dots$) Answer: (C) :::

Q3. A ball is thrown vertically upward with speed u. It crosses a height h twice, at times t1 and t2. The product t1t2 is equal to: (A) hg   (B) 2hg   (C) 4hg   (D) u2g2
::: details Show Solution The height equation is: $$h = ut - \frac{1}{2}gt^2 \implies \frac{1}{2}gt^2 - ut + h = 0$$ Multiplying by 2: gt2-2ut+2h=0
 Since t1 and t2 are the roots of this quadratic equation, by Vieta's formulas: $$t_1 t_2 = \frac{\text{constant term}}{\text{leading coefficient}} = \mathbf{\frac{2h}{g}}$$ Answer: (B) :::

Q4. A car travels the first half of a distance between two places at a speed of $30\text{ km/h}$ and the second half at $50\text{ km/h}$. The average speed of the car for the whole journey is: (A) $42.5\text{ km/h}$   (B) $40.0\text{ km/h}$   (C) $37.5\text{ km/h}$   (D) $35.0\text{ km/h}$
::: details Show Solution For two equal distances covered at speeds v1 and v2, average speed is the harmonic mean: $$v_{\text{avg}} = \frac{2v_1 v_2}{v_1 + v_2} = \frac{2(30)(50)}{30 + 50} = \frac{3000}{80} = \mathbf{37.5\text{ km/h}}$$ Answer: (C) :::

Q5. A body moving with uniform acceleration has a velocity of $10\text{ m/s}$ when passing point A and $20\text{ m/s}$ when passing point B. What is its velocity at the midpoint M of AB? (A) $15\text{ m/s}$   (B) $10\sqrt{2}\text{ m/s}$   (C) $5\sqrt{10}\text{ m/s}$   (D) $12\sqrt{2}\text{ m/s}$
::: details Show Solution For uniform acceleration, the velocity at the midpoint M of a segment with endpoint velocities u and v is: vM=u2+v22
 Substituting $u = 10\text{ m/s}$ and $v = 20\text{ m/s}$: $$v_M = \sqrt{\frac{10^2 + 20^2}{2}} = \sqrt{\frac{100 + 400}{2}} = \sqrt{250} = \mathbf{5\sqrt{10}\text{ m/s}}$$ Answer: (C) :::

Q6. Water drops fall from a tap at regular intervals of time. The first drop strikes the floor $5\text{ m}$ below at the exact instant the fourth drop begins to fall. How far below the tap is the second drop at that instant? ($g = 10\text{ m/s}^2$) (A) $2.22\text{ m}$   (B) $1.25\text{ m}$   (C) $3.33\text{ m}$   (D) $0.56\text{ m}$
::: details Show Solution 
Let  be the time interval between consecutive drops. When the $1^{\text{st}}$ drop hits the floor, it has been falling for 3: $$H = \frac{1}{2}g(3\tau)^2 \implies 5 = \frac{1}{2}(10)(9\tau^2) \implies \tau^2 = \frac{1}{9} \implies \tau = \frac{1}{3}\text{ s}$$ At this instant, the $2^{\text{nd}}$ drop has been falling for $2\tau = \frac{2}{3}\text{ s}$. Its distance below the tap is: $$y_2 = \frac{1}{2}g(2\tau)^2 = 5 \times \frac{4}{9} = \frac{20}{9} \approx \mathbf{2.22\text{ m}}$$ Answer: (A) :::

Q7. The acceleration of a particle moving in a straight line varies with displacement as $a = 2x + 1\text{ m/s}^2$. If the particle starts from rest at x=0, what is its velocity at $x = 2\text{ m}$? (A) $\sqrt{6}\text{ m/s}$   (B) $2\sqrt{3}\text{ m/s}$   (C) $\sqrt{12}\text{ m/s}$   (D) $4\text{ m/s}$
::: details Show Solution Use the chain rule relation a=vdvdx: $$v\,dv = (2x + 1)\,dx$$ Integrate from (x=0,v=0) to (x=2,v=v): $$\int_{0}^{v} v\,dv = \int_{0}^{2} (2x + 1)\,dx$$ $$\frac{v^2}{2} = \left[x^2 + x\right]_{0}^{2} = 4 + 2 = 6 \implies v^2 = 12 \implies v = \mathbf{2\sqrt{3}\text{ m/s}}$$ (Note: 12=23, both options represent the same value; standard form is $2\sqrt{3}\text{ m/s}$.) Answer: (B) :::

Q8. A car accelerates from rest at a constant rate  for some time, after which it decelerates at a constant rate  and comes to rest. If the total time elapsed is t, the maximum velocity acquired by the car is: (A) 2+2t   (B) 2-2t   (C) +t   (D) +t
::: details Show Solution Let t1 be the time of acceleration and t2 be the time of deceleration, so t1+t2=t. During acceleration: $v_{\max} = \alpha t_1 \implies t_1 = \frac{v_{\max}}{\alpha}$. During deceleration: $0 = v_{\max} - \beta t_2 \implies t_2 = \frac{v_{\max}}{\beta}$. Adding both times: t=t1+t2=v1+1=v+
 $$v_{\max} = \mathbf{\left(\frac{\alpha\beta}{\alpha + \beta}\right)t}$$ Answer: (D) :::

Q9. A bullet loses 120 of its velocity in passing through a wooden plank. What is the least number of identical planks required to stop the bullet? (A) 10   (B) 11   (C) 12   (D) 20
::: details Show Solution Let each plank have thickness d and provide constant retardation a. After passing through one plank, velocity becomes v=u-u20=1920u. From v2-u2=-2ad: 2ad=u2-19202u2=u21-361400=39400u2
 To completely stop the bullet (vf=0) over n planks (total thickness nd): $$u^2 = 2a(nd) = n\left(\frac{39}{400}u^2\right) \implies n = \frac{400}{39} \approx 10.26$$ Since n must be a whole number sufficient to bring it to rest, the least number of planks required is $\mathbf{11}$. Answer: (B) :::

Q10. A passenger is standing at a distance d behind a bus. The bus starts moving away from rest with constant acceleration a, and at the same instant the passenger runs toward the bus at constant speed v. What is the minimum speed v required for the passenger to catch the bus? (A) ad   (B) 2ad   (C) 2ad   (D) ad2
::: details Show Solution 
In the reference frame of the bus:
Initial separation to close: $s_{\text{rel}} = d$
Initial relative velocity: $u_{\text{rel}} = v - 0 = v$
Relative acceleration: $a_{\text{rel}} = 0 - a = -a$
Using $s_{\text{rel}} = u_{\text{rel}}t + \frac{1}{2}a_{\text{rel}}t^2$: $$d = vt - \frac{1}{2}at^2 \implies \frac{1}{2}at^2 - vt + d = 0$$ For the passenger to catch the bus, there must be a real solution for t (discriminant D0): $$v^2 - 4\left(\frac{a}{2}\right)d \ge 0 \implies v^2 \ge 2ad \implies v_{\min} = \mathbf{\sqrt{2ad}}$$ Answer: (B) :::

Q11. The deceleration experienced by a moving motorboat after its engine is shut off is given by dvdt=-kv3, where k is a positive constant. If v0 is the magnitude of the velocity at the cutoff instant, the magnitude of the velocity at time t after cutoff is: (A) v01+2v02kt   (B) v0e-kt   (C) v01+v0kt   (D) v02
::: details Show Solution Separate variables and integrate from (t=0,v=v0) to (t=t,v=v): $$\int_{v_0}^{v} v^{-3}\,dv = -k\int_{0}^{t} dt$$ $$\left[-\frac{1}{2v^2}\right]_{v_0}^{v} = -kt \implies \frac{1}{2v^2} - \frac{1}{2v_0^2} = kt$$ $$\frac{1}{v^2} = \frac{1}{v_0^2} + 2kt = \frac{1 + 2v_0^2 kt}{v_0^2} \implies v = \mathbf{\frac{v_0}{\sqrt{1 + 2v_0^2 kt}}}$$ Answer: (A) :::

Q12. A particle moves along the x-axis such that its velocity varies with position x as shown in the linear graph below: at x=0, v=v0, and at x=x0, v=0. Which expression represents its acceleration a as a function of x? (A) a=-v02x02x+v02x0   (B) a=v02x02x-v02x0   (C) a=-v0x0x+v0   (D) a=v02x02x
::: details Show Solution 
The equation of the straight line passing through (0,v0) and (x0,0) is: v=-v0x0x+v0
 Differentiating with respect to x: dvdx=-v0x0
 Using a=vdvdx: $$a = \left(-\frac{v_0}{x_0}x + v_0\right)\left(-\frac{v_0}{x_0}\right) = \mathbf{\frac{v_0^2}{x_0^2}x - \frac{v_0^2}{x_0}}$$ Answer: (B) :::

Q13. A particle starts from rest at t=0 and moves in a straight line with the acceleration–time (a–t) graph described by: $a = +4\text{ m/s}^2$ from t=0 to $t = 2\text{ s}$, a=0 from t=2 to $t = 4\text{ s}$, and $a = -4\text{ m/s}^2$ from t=4 to $t = 6\text{ s}$. What is the total distance travelled by the particle in $6\text{ s}$? (A) $16\text{ m}$   (B) $24\text{ m}$   (C) $32\text{ m}$   (D) $40\text{ m}$
::: details Show Solution 
Find velocity at each interval boundary using area under the a–t graph:
At t=0: v=0.
From 0 to $2\text{ s}$: $v(2) = 0 + (4 \times 2) = 8\text{ m/s}$.
From 2 to $4\text{ s}$: $a = 0 \implies v(4) = 8\text{ m/s}$.
From 4 to $6\text{ s}$: $v(6) = 8 + (-4 \times 2) = 0\text{ m/s}$.
Since velocity is never negative, distance equals the area of the v–t trapezium (parallel sides $6\text{ s}$ and $2\text{ s}$, height $8\text{ m/s}$): $$D = \frac{1}{2}(6 + 2)(8) = \mathbf{32\text{ m}}$$ Answer: (C) :::

Q14. A body is projected vertically upward with a velocity of $25\text{ m/s}$. Taking $g = 10\text{ m/s}^2$, what is the distance travelled by the body in the $3^{\text{rd}}$ second of its motion? (A) $0\text{ m}$   (B) $2.5\text{ m}$   (C) $5.0\text{ m}$   (D) $1.25\text{ m}$
::: details Show Solution Check if the body reverses direction inside the $3^{\text{rd}}$ second ($t = 2\text{ s}$ to $t = 3\text{ s}$): $$t_{\text{turn}} = \frac{u}{g} = \frac{25}{10} = 2.5\text{ s}$$ Because 2<2.5<3, the particle reaches its peak at $2.5\text{ s}$ and falls back for $0.5\text{ s}$! (The formula s3 would wrongly give $0\text{ m}$, which is displacement.) Splitting at $t_{\text{turn}} = 2.5\text{ s}$:
Distance upward from 2.0 to $2.5\text{ s}$ ($0.5\text{ s}$ before peak) $= \frac{1}{2}g(0.5)^2 = 5(0.25) = 1.25\text{ m}$.
Distance downward from 2.5 to $3.0\text{ s}$ ($0.5\text{ s}$ after peak) $= \frac{1}{2}g(0.5)^2 = 1.25\text{ m}$.
Total distance in the $3^{\text{rd}}$ second: $$d_3 = 1.25 + 1.25 = \mathbf{2.5\text{ m}}$$ Answer: (B) :::

Q15. A ball is thrown vertically upward from the ground with speed u in a medium that exerts a constant air resistance causing retardation b (b<g). If t1 is the time of ascent and t2 is the time of descent, then: (A) t1=t2   (B) t1>t2   (C) t1<t2   (D) t1+t2=2ug
::: details Show Solution
Upward motion: Both gravity and air drag act downward, so net deceleration is $a_{\text{up}} = g + b$: $$H_{\max} = \frac{u^2}{2(g + b)}, \qquad t_1 = \sqrt{\frac{2H_{\max}}{g + b}}$$
Downward motion: Gravity acts downward while air drag opposes upward, so net acceleration is $a_{\text{down}} = g - b$: t2=2Hg-b
Since g-b<g+b, the denominator for t2 is smaller, giving t1<t2 (descent always takes longer than ascent with air drag). Answer: (C) :::
