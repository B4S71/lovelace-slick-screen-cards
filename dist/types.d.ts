/**
 * Type definitions for Home Assistant custom cards
 * @version 0.2.0
 */
export interface HomeAssistant {
    states: Record<string, HassEntity>;
    callApi: <T>(method: string, path: string, data?: any) => Promise<T>;
    callService: (domain: string, service: string, serviceData?: any) => Promise<void>;
    callWS: <T>(msg: any) => Promise<T>;
    config: any;
    connection: any;
    connected: boolean;
    language: string;
    selectedLanguage: string | null;
    localize: (key: string, ...args: any[]) => string;
    panels: any;
    panelUrl: string;
    resources: any;
    themes: any;
    user: any;
    areas: Record<string, any>;
    devices: Record<string, any>;
    entities: Record<string, any>;
}
declare global {
    interface Window {
        customCards: Array<{
            type: string;
            name: string;
            description: string;
            preview?: boolean;
        }>;
        customBadges: Array<{
            type: string;
            name: string;
            description: string;
            preview?: boolean;
        }>;
    }
}
export interface HassEntity {
    entity_id: string;
    state: string;
    last_changed: string;
    last_updated: string;
    attributes: Record<string, any>;
    context: {
        id: string;
        parent_id: string | null;
        user_id: string | null;
    };
}
export interface LovelaceCardConfig {
    type: string;
    [key: string]: any;
}
export interface WindCompassCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-wind-compass-card';
    title?: string;
    direction_entity: string;
    instant_direction_entity?: string;
    speed_entity: string;
    gust_entity?: string;
    max_speed?: number;
    raffstore_limit_entity?: string;
    rollo_limit_entity?: string;
    warn_multiplier?: number;
    bucket_size?: number;
    simple_mode?: boolean;
    show_history?: boolean;
}
export interface HistoryState {
    entity_id: string;
    state: string;
    last_changed: string;
    last_updated: string;
    attributes: Record<string, any>;
}
export interface BucketData {
    duration: number;
    totalSpeed: number;
}
export interface MiniWeatherCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-minimal-weather-card';
    /** Flat colours, no animations/blur/filters, for weak wall panels */
    lite?: boolean;
    entity: string;
    title?: string;
    mode?: 'daily' | 'hourly';
    temp_sensor?: string;
    humidity_sensor?: string;
    wind_sensor?: string;
    sun_entity?: string;
    show_forecast?: boolean;
    show_details?: boolean;
    forecast_rows?: number;
}
export interface ForecastData {
    datetime: string;
    condition: string;
    temperature?: number;
    temp_max?: number;
    templow?: number;
    temp_min?: number;
    precipitation?: number;
    precipitation_probability?: number;
    wind_speed?: number;
    humidity?: number;
}
export interface SquircleClockTimerConfig {
    entity: string;
    name?: string;
    color?: string;
}
export interface SquircleClockCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-squircle-clock-card';
    /** Flat colours, no animations/blur/filters, for weak wall panels */
    lite?: boolean;
    display_mode?: 'analog' | 'digital';
    font_style?: 'standard' | 'thin' | 'retro';
    surface_style?: 'slick' | 'theme';
    time_format?: '24h' | '12h';
    show_seconds?: boolean;
    show_date?: boolean;
    show_ticks?: boolean;
    smooth_seconds?: boolean;
    timezone?: string;
    timezone_entity?: string;
    sun_entity?: string;
    timers?: Array<string | SquircleClockTimerConfig>;
}
export interface SimpleClimateCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-simple-climate-card';
    /** Flat colours, no animations/blur/filters, for weak wall panels */
    lite?: boolean;
    entity: string;
    name?: string;
    hot_water_entity?: string;
    show_heating_graph?: boolean;
    show_hot_water_graph?: boolean;
    heating_graph_entity?: string;
    hot_water_graph_entity?: string;
    hot_water_active_entity?: string;
    /** Entity whose on/heating state marks heating periods (default: climate hvac_action) */
    heating_active_entity?: string;
    /** Shade heating / hot water periods in the 24h graphs (default: true) */
    show_activity_bands?: boolean;
    sensors?: {
        temp?: string;
        target_high?: string;
        target_low?: string;
    };
    /**
     * Current indoor humidity shown next to the big temperature.
     * Falls back to the climate entity's `current_humidity` attribute.
     */
    humidity_entity?: string;
    /** Show the humidity next to the temperature (default: true when a value exists) */
    show_humidity?: boolean;
    /** Show the small house-wide min/max sub-status under the big values (default: true) */
    show_min_max?: boolean;
    /** Show the area name of the coldest / warmest / driest / wettest room (default: true) */
    show_min_max_area?: boolean;
    /**
     * Aggregate entity (min_max / group helper) whose `entity_id` attribute lists the
     * indoor temperature sensors used for the house-wide min/max.
     * Falls back to `sensors.temp`.
     */
    indoor_temperature_entity?: string;
    /**
     * Aggregate entity whose `entity_id` attribute lists the indoor humidity sensors.
     * Falls back to `humidity_entity`.
     */
    indoor_humidity_entity?: string;
    /** Explicit sensor list for the temperature min/max (wins over the aggregate entity) */
    temperature_sensors?: string[];
    /** Explicit sensor list for the humidity min/max (wins over the aggregate entity) */
    humidity_sensors?: string[];
    /** Degrees outside the target band at which the surface colour is fully saturated (default: 3) */
    temperature_span?: number;
    /** Air quality score, 0..100, higher is better (Amazon Air Quality Monitor) */
    air_quality_entity?: string;
    /** Per-room "ventilation needed" booleans; on = this room asks for ventilation */
    ventilation_entities?: string[];
    /** Per-room advice texts (input_text, "🔴 Headline – details"), listed when the humidity status is tapped. Optional: by default every input_text with such a state is found automatically */
    ventilation_advice_entities?: string[];
    /** Below this the air counts as dry (default: 40) */
    humidity_low?: number;
    /** Above this the air counts as humid (default: 65) */
    humidity_high?: number;
    /** A flagged room at or above this is urgent (default: 80) */
    humidity_critical?: number;
    /**
     * Convert each room humidity from its sensor's own temperature to the climate
     * temperature before averaging and before rating the rooms (default: false).
     * The temperature sensor is found on the same device.
     */
    humidity_temperature_correction?: boolean;
}
export interface EnergyFlowCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-energy-flow-card';
    /** Flat colours, no animations/blur/filters, for weak wall panels */
    lite?: boolean;
    title?: string;
    grid_entity?: string;
    grid_import_entity?: string;
    grid_export_entity?: string;
    solar_entity?: string;
    solar_today_energy_entity?: string;
    solar_expected_energy_entity?: string;
    solar_total_energy_entity?: string;
    solar_remaining_energy_entity?: string;
    battery_entity?: string;
    battery_soc_entity?: string;
    battery_capacity_entity?: string;
    battery_capacity_kwh?: number;
    home_entity?: string;
    autarky_entity?: string;
    self_consumption_entity?: string;
    inverted_grid?: boolean;
    inverted_battery?: boolean;
}
export interface PersonCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-person-card';
    people?: string[];
    entity?: string;
    layout?: 'wrap' | 'horizontal';
    size?: number;
    align?: 'start' | 'center' | 'end';
    show_status_dot?: boolean;
}
export interface VacuumCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-vacuum-card';
    entity: string;
    start_button_entity?: string;
    automation_entity?: string;
    schedule_time_entity?: string;
}
export interface MowerCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-mower-card';
    entity: string;
    start_button_entity?: string;
    automation_entity?: string;
    schedule_time_entity?: string;
}
export interface CalendarRule {
    pattern: string;
    color: string;
}
export interface CalendarBadgeConfig {
    entity: string;
    label?: string;
    icon?: string;
    days?: number;
    color?: string;
    rules?: CalendarRule[];
    show_status?: boolean;
}
export interface EntityBadgeConfig {
    entity: string;
    label?: string;
    icon?: string;
    color?: string;
    /** States that count as active (default: on, active, home) */
    active_states?: string[];
    /** Keep the badge visible while inactive, rendered in inactive_color */
    always_show?: boolean;
    inactive_color?: string;
    /** Use the entity_picture instead of the icon (default: true) */
    show_picture?: boolean;
    /** Derive playing badge color from media_player album cover (default: true) */
    use_art_colors?: boolean;
    /** Show compact label + status pill beside the icon (default: inherits card show_status / true) */
    show_status?: boolean;
    /** Optional secondary entity for status text */
    status_entity?: string;
    /** Optional lock entity (e.g. lock.haustuere) for combined door/lock status */
    lock_entity?: string;
    /** Optional door contact binary_sensor (e.g. binary_sensor.haustuere_door_sensor) for open/closed status */
    door_entity?: string;
    /** Standard HA action; without it a tap turns the entity off */
    tap_action?: Record<string, unknown>;
}
export interface NotificationBadgeCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-notification-badge-card';
    /** Flat colours, no animations/blur/filters, for weak wall panels */
    lite?: boolean;
    calendars?: CalendarBadgeConfig[];
    entities?: EntityBadgeConfig[];
    size?: number;
    align?: 'start' | 'center' | 'end';
    /** Show compact status pill next to badge icon (default: true) */
    show_status?: boolean;
}
export interface LightControlCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-light-control-card';
    entity: string;
    name?: string;
    covers?: string[];
    layout?: 'auto' | 'compact' | 'small' | 'medium' | 'large';
}
export interface MediaPresetConfig {
    name: string;
    icon?: string;
    media_content_id?: string;
    media_content_type?: string;
    service?: string;
    service_data?: Record<string, unknown>;
}
export interface MediaPlayerCardConfig extends LovelaceCardConfig {
    type: 'custom:slick-media-player-card';
    /** Flat colours, no animations/blur/filters, for weak wall panels */
    lite?: boolean;
    entity: string;
    /** Optional additional players shown as quick-switch pills in the header */
    entities?: string[];
    name?: string;
    /** Extract dynamic Now-Playing surface colors from album cover (default: true) */
    use_art_colors?: boolean;
    /** Show live seekable progress bar (default: true) */
    show_progress?: boolean;
    /** Show volume slider & mute control (default: true) */
    show_volume?: boolean;
    /** Show transport controls (default: true) */
    show_controls?: boolean;
    /** Show source indicator / quick switcher when available (default: true) */
    show_source?: boolean;
    /** Optional speakers that can be joined/unjoined with the active player */
    group_entities?: string[];
    /** Optional one-tap favorite playlists / radio stations */
    presets?: MediaPresetConfig[];
}
//# sourceMappingURL=types.d.ts.map