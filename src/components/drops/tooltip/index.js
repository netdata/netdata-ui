import { useRef, Fragment, useLayoutEffect } from "react"
import Drop from "@/components/drops/drop"
import useForwardRef from "@/hooks/useForwardRef"
import useToggle from "@/hooks/useToggle"
import useClonedChildren from "@/components/drops/mixins/useClonedChildren"
import useDescribedId from "@/components/drops/mixins/useDescribedId"
import dropAlignMap from "@/components/drops/mixins/dropAlignMap"
import TooltipBubble, { isTitleDescription } from "./bubble"
import TooltipSurface from "./surface"

const getContent = content => (typeof content === "function" ? content() : content)

const Tooltip = ({
  plain,
  open: initialOpen = false,
  align = "top",
  dropProps,
  content,
  animation,
  disabled,
  zIndex = 80,
  delay = 600,
  children,
  allowHoverOnTooltip,
  appearance = "inverse",
  maxWidth,
  ref: parentRef,
  ...rest
}) => {
  const id = useDescribedId(rest["aria-describedby"])
  const [isOpen, , open, close] = useToggle(false)
  const [ref, setRef] = useForwardRef(parentRef)
  const onAccessorRef = useRef(false)
  const onTooltipRef = useRef(false)

  const targetElement = useClonedChildren(children, setRef, {
    onMouseEnter: () => {
      onAccessorRef.current = true
      if (delay) {
        setTimeout(() => {
          if (onAccessorRef.current) {
            open()
          }
        }, delay)
      } else {
        open()
      }
    },
    onMouseLeave: !allowHoverOnTooltip
      ? () => {
          close()
          onAccessorRef.current = false
        }
      : () =>
          setTimeout(() => {
            if (onTooltipRef.current) return
            close()
            onAccessorRef.current = false
          }, 300),
    onFocus: open,
    onBlur: close,
    ...(isOpen && { "aria-describedby": id }),
    ...rest,
  })

  useLayoutEffect(() => {
    if (ref.current && initialOpen) open()
  }, [])

  if (!content) {
    return children
  }

  const body = isOpen && ref.current && !disabled ? getContent(content) : null

  return (
    <Fragment>
      {targetElement}
      {isOpen && ref.current && !disabled && (
        <Drop
          noEvents={!allowHoverOnTooltip}
          align={dropProps?.align || dropAlignMap[align]}
          hideShadow
          id={id}
          onClickOutside={close}
          onMouseEnter={() => (onTooltipRef.current = true)}
          onMouseLeave={() => {
            onTooltipRef.current = false
            close()
          }}
          target={ref.current}
          {...dropProps}
          animation={animation}
          onEsc={close}
          zIndex={zIndex}
        >
          {plain ? (
            body
          ) : appearance === "surface" ? (
            <TooltipSurface
              content={body}
              structured={isTitleDescription(body)}
              maxWidth={maxWidth}
            />
          ) : (
            <TooltipBubble content={body} width={{ max: "300px" }} />
          )}
        </Drop>
      )}
    </Fragment>
  )
}

export default Tooltip
