# Add a promotion code

Marketing wants a SAVE10 promotion for baskets of at least $50 before tax.

- Let the shopper apply and remove the code. Ignore case and surrounding spaces. Reject unknown codes clearly.
- Rails must calculate the discount from stored prices and quantities. Discount 10% of the subtotal rounded to the nearest cent, with half cents rounded up. Never stack repeated applications.
- Show subtotal, discount and amount due. Recalculate after quantity changes. Keep a valid code applied below the threshold with a zero discount and explain why.
- No persistence across page reloads, taxes or checkout required.

## Timebox

Allow 60 minutes after setup. Spend about 10 minutes exploring, 35 implementing,
10 testing and 5 walking through your changes. Add focused automated coverage,
demonstrate the user flow and explain one tradeoff or remaining risk.
Keep unrelated functionality intact. No deployment or authentication work is needed.
