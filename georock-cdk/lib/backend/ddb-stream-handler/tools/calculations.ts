/**
 * Check if a number is in a range
 * @param number The value to check
 * @param range_min The minimum value
 * @param range_max The maximum value
 * @returns true if the value is in the range, false otherwise
 */
export const inRange = ({
  number,
  range_min,
  range_max,
}: {
  number: number
  range_min: number
  range_max: number
}) => number >= range_min && number <= range_max

/**
 * Check if a number is less than a target
 * @param value The value to check
 * @param target The target value
 * @returns true if the value is less than the target, false otherwise
 */
export const lessThan = ({
  value,
  target,
}: {
  value: number
  target: number
}) => value < target

/**
 * Check if a number is less than a target
 * @param value The value to check
 * @param target The target value
 * @returns true if the value is greater than the target, false otherwise
 */
export const greaterThan = ({
  value,
  target,
}: {
  value: number
  target: number
}) => value > target
